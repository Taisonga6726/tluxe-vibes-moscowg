import silk from '@/assets/brand-side-ornament.webp.asset.json';

export default function BrandSilkBackground() {
  return (
    <div className="brand-silk-background" aria-hidden="true">
      <div className="brand-silk-viewport">
        {['left', 'right'].map(side => (
          <div key={side} className={`brand-silk-edge brand-silk-${side}`}>
            <div className="brand-silk-wave">
              <img src={silk.url} alt="" className="brand-silk-ribbon" />
              <img src={silk.url} alt="" className="brand-silk-ribbon brand-silk-flow" />
              <img src={silk.url} alt="" className="brand-silk-ribbon brand-silk-flow brand-silk-flow-next" />
              <img src={silk.url} alt="" className="brand-silk-ribbon brand-silk-glint" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}