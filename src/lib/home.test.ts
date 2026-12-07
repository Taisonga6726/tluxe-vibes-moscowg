import { describe, expect, it } from 'vitest';
import { siteMenu } from './home';

describe('site menu', () => {
  it('offers services through one entry, the catalog', () => {
    for (const onHome of [true, false]) {
      const labels = siteMenu(onHome).map(item => item.label);
      expect(labels.filter(label => /услуг/i.test(label))).toEqual(['Каталог услуг']);
      expect(labels).not.toContain('Услуги');
    }
  });

  it('orders the home menu: home, business, catalog, contacts', () => {
    expect(siteMenu(true).map(item => item.label)).toEqual(['Главная', 'Для бизнеса', 'Каталог услуг', 'Контакты']);
  });
});
