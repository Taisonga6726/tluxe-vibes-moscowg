

## Добавить надписи над логотипом: «ИСКУССТВО ТЕХНОЛОГИЙ» + «Tanya Gaiduk»

На референсе: крупный золотой текст «ИСКУССТВО ТЕХНОЛОГИЙ» (uppercase, жирный, с золотым градиентом и свечением), под ним курсивная золотая подпись «Tanya Gaiduk» (скрипт/рукописный стиль).

### Изменения в `src/pages/Index.tsx`

Добавить два текстовых блока **над** логотипом TG (перед блоком с `<Sparkles/>` и `<TGLogo/>`):

1. **«ИСКУССТВО ТЕХНОЛОГИЙ»** — `font-display`, uppercase, `text-gold-gradient-3d`, размер `text-3xl md:text-5xl lg:text-6xl`, `tracking-widest`, `font-bold`, золотое свечение (text-shadow). Анимация fade-in сверху (delay 0s).

2. **«Tanya Gaiduk»** — курсивный рукописный шрифт. Подключить Google Font «Great Vibes» (или «Dancing Script») через `index.html`. Золотой цвет `text-primary`, `text-2xl md:text-4xl`, `italic`. Анимация fade-in (delay 0.15s).

3. Отступ `mb-6` под блоком надписей.

4. Сдвинуть задержки анимации остальных элементов: логотип → 0.3s, заголовок → 0.5s, подзаголовок → 0.8s, кнопка → 1.1s.

### Изменения в `index.html`

Добавить в `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" rel="stylesheet">
```

### Порядок элементов в Hero (сверху вниз)
1. **ИСКУССТВО ТЕХНОЛОГИЙ** — золотой градиент, крупно
2. **Tanya Gaiduk** — курсив, рукописный шрифт, золото
3. Логотип TG с искрами
4. «Luxury Digital Services» — существующий заголовок
5. Подзаголовок
6. Кнопка «Каталог услуг»

