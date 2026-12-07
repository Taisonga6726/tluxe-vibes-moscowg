import { useEffect, useRef, useState } from 'react';

/** Scene geometry as fractions of the 2200×1058 picture. */
const SUN = [0.3636, 0.5388];
const HORIZON = 0.5482;
const TABLE = 0.7514;

const VERT = 'attribute vec2 p; varying vec2 uv; void main(){ uv = vec2(p.x * .5 + .5, .5 - p.y * .5); gl_Position = vec4(p, 0., 1.); }';
/**
 * Zones texture: R = sky, G = sea, B = edge ribbons. Everything else (person, table, columns,
 * ceiling, painted name) has no zone and stays the still picture underneath.
 */
const FRAG = `
precision highp float;
varying vec2 uv;
uniform sampler2D scene, zones;
uniform float t;
uniform vec2 sun;
uniform float horizon, table;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
void main(){
  vec3 z = texture2D(zones, uv).rgb;
  float any = max(z.r, max(z.g, z.b));
  if (any < .004) { gl_FragColor = vec4(0.); return; }
  vec2 q = uv;
  // Ribbons: the bend travels from top to bottom, colours untouched.
  q.x += sin(uv.y * 15. - t * 1.15) * .0042 * z.b;
  q.y += sin(uv.x * 26. - t * .9 + uv.y * 6.) * .0022 * z.b;
  // Sea: ripples that tighten toward the horizon, plus a slow swell.
  float d = clamp((uv.y - horizon) / (table - horizon), 0., 1.);
  float ph = 26. * log(d + .035);
  q.x += (sin(ph * 2.2 + t * 1.5) * .0016 + sin(ph * .9 - t * .7 + uv.x * 9.) * .0022) * (.35 + d) * z.g;
  q.y += sin(ph * 1.6 + t * 1.1 + uv.x * 14.) * .0011 * (.3 + d) * z.g;
  // Clouds: steady drift with a slow change of shape (two cross-faded phases hide the loop).
  vec2 flow = vec2(.011, 0.) + (vec2(noise(uv * 5. + t * .03), noise(uv * 5. + 40. - t * .03)) - .5) * .009;
  flow *= z.r * (.55 + .45 * smoothstep(horizon, 0., uv.y));
  float p1 = fract(t * .045), p2 = fract(t * .045 + .5);
  vec3 c = mix(texture2D(scene, q - flow * (p1 - .5)).rgb, texture2D(scene, q - flow * (p2 - .5)).rgb, abs(1. - 2. * p1));
  // Sun: soft breathing glow with slow rays.
  vec2 sv = (uv - sun) * vec2(1., .4809);
  float sd = length(sv);
  float ang = atan(sv.y, sv.x);
  float rays = .5 + .5 * sin(ang * 9. + t * .12) * sin(ang * 5. - t * .08);
  float pulse = .5 + .5 * sin(t * .8);
  float glow = exp(-sd * sd / .0035) * (.20 + .12 * pulse) + exp(-sd / .11) * rays * (.07 + .04 * pulse) * step(uv.y, horizon + .004);
  c += vec3(1., .78, .52) * glow * max(z.r, z.g);
  // Sea glints: a gold path under the sun, fuchsia sparks spreading wider.
  float dx = abs(uv.x - sun.x);
  vec2 cell = vec2(uv.x * 520., ph * 9.);
  vec2 id = floor(cell);
  float h = hash(id);
  vec2 f = fract(cell) - .5;
  float tw = pow(max(0., sin(t * (1.6 + 3.4 * h) + h * 60.)), 10.) * smoothstep(.5, .08, length(f * vec2(1., 1.6)));
  float path = smoothstep(.02 + .09 * d, 0., dx) * step(.62, h);
  float wide = smoothstep(.10 + .34 * d, .02, dx) * step(.9, h);
  float fadeY = smoothstep(0., .04, d) * (1. - .45 * d);
  c += (vec3(1., .9, .66) * path * 1.1 + vec3(1., .42, .74) * wide * .8) * tw * fadeY * z.g;
  float a = smoothstep(0., .06, any);
  gl_FragColor = vec4(min(c, 1.) * a, a);
}`;

/** The hero scene alive: drifting clouds, breathing sea, pulsing sun, glints on the water, swaying ribbons. */
const HeroLivingScene = ({ src, zones }: { src: string; zones: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });
    if (!gl) return;
    let frame = 0, last = 0, elapsed = 0, visible = true, disposed = false, loaded = 0;

    const shader = (type: number, source: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      return s;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(program, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(program, 'p');
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    gl.uniform2f(gl.getUniformLocation(program, 'sun'), SUN[0], SUN[1]);
    gl.uniform1f(gl.getUniformLocation(program, 'horizon'), HORIZON);
    gl.uniform1f(gl.getUniformLocation(program, 'table'), TABLE);
    const time = gl.getUniformLocation(program, 't');

    const texture = (unit: number, name: string, url: string) => {
      gl.uniform1i(gl.getUniformLocation(program, name), unit);
      const img = new Image();
      img.onload = () => {
        if (disposed) return;
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        loaded += 1;
        sync();
      };
      img.src = url;
    };

    const resize = () => {
      const box = canvas.getBoundingClientRect();
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      // The canvas keeps the picture's proportions; CSS crops it exactly like the picture on small screens.
      const w = Math.min(1760, Math.max(640, Math.round(box.width * ratio)));
      const h = Math.round(w * 1058 / 2200);
      if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; gl.viewport(0, 0, w, h); }
    };

    const draw = (now: number) => {
      frame = 0;
      if (disposed || reduced.matches || !visible || document.hidden || loaded < 2) return;
      if (now - last >= 1000 / 30) {
        elapsed += last ? Math.min((now - last) / 1000, .1) : 0;
        last = now;
        gl.uniform1f(time, elapsed);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        canvas.dataset.frames = String(Number(canvas.dataset.frames || 0) + 1);
        setReady(true);
      }
      frame = requestAnimationFrame(draw);
    };
    function sync() {
      cancelAnimationFrame(frame);
      frame = 0;
      last = 0;
      if (reduced.matches) setReady(false);
      else if (visible && !document.hidden && loaded === 2) frame = requestAnimationFrame(draw);
    }

    const sizeObserver = new ResizeObserver(resize);
    sizeObserver.observe(canvas);
    const viewObserver = new IntersectionObserver(entries => { visible = entries.some(e => e.isIntersecting); sync(); });
    viewObserver.observe(canvas);
    const lost = (e: Event) => { e.preventDefault(); disposed = true; setReady(false); };
    canvas.addEventListener('webglcontextlost', lost);
    reduced.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    resize();
    texture(0, 'scene', src);
    texture(1, 'zones', zones);

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      sizeObserver.disconnect();
      viewObserver.disconnect();
      canvas.removeEventListener('webglcontextlost', lost);
      reduced.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
    };
  }, [src, zones]);

  return <canvas ref={canvasRef} className="home-banner-living" data-living={ready} aria-hidden="true" />;
};

export default HeroLivingScene;
