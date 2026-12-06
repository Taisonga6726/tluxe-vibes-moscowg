import { describe, it, expect } from 'vitest';
import { formatFromPrice, formatServiceNumber, serviceBlocks, TURNKEY_OFFER } from './catalog';

const plain = (s: string) => s.replace(/\u00A0/g, ' ');

describe('catalog rules', () => {
  it('shows a price only as «от … ₽»', () => {
    expect(plain(formatFromPrice(15000))).toBe('от 15 000 ₽');
    expect(plain(formatFromPrice(5000))).toBe('от 5 000 ₽');
  });

  it('prices the turnkey offer from 50 000 ₽', () => {
    expect(plain(formatFromPrice(TURNKEY_OFFER.price))).toBe('от 50 000 ₽');
  });

  it('numbers services with two digits', () => {
    expect(formatServiceNumber(1)).toBe('01');
    expect(formatServiceNumber(null)).toBe('');
  });

  it('shows only the blocks that have text, in the approved order', () => {
    const blocks = serviceBlocks({ for_whom: '', for_what: 'Для продаж', task: '  ', creates: 'Сайт', client_gets: null });
    expect(blocks.map((b) => b.heading)).toEqual(['Для чего', 'Что создаю']);
    expect(serviceBlocks({})).toEqual([]);
  });
});
