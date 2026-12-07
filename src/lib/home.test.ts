import { describe, expect, it } from 'vitest';
import { HOME_ABOUT, HOME_CONTACT, HOME_ICONS, HOME_PROCESS, HOME_SKILLS, siteMenu } from './home';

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

describe('home icons', () => {
  it('gives every home card a known brand icon', () => {
    const cards = [...HOME_ABOUT.cards, ...HOME_SKILLS.cards, ...HOME_PROCESS.steps];
    expect(cards).toHaveLength(12);
    for (const card of cards) expect(HOME_ICONS).toContain(card.icon);
    expect(HOME_CONTACT.extra).toHaveLength(6);
    for (const direction of HOME_CONTACT.extra) expect(HOME_ICONS).toContain(direction.icon);
  });

  it('shows Telegram, MAX, VK and e-mail as contact icons with their links', () => {
    expect(HOME_CONTACT.links.map(l => [l.label, l.icon])).toEqual([['Telegram', 'telegram'], ['MAX', 'max'], ['ВКонтакте', 'vk'], ['E-mail', 'mail']]);
    for (const link of HOME_CONTACT.links) expect(link.href).toMatch(/^(https:\/\/|mailto:)/);
  });
});
