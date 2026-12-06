import { describe, it, expect } from 'vitest';
import { projectLink, visibleSections, visibleScreenshots } from './cases';

describe('case page rules', () => {
  it('shows «Посмотреть проект» only when a real link is given', () => {
    expect(projectLink('https://example.com/demo')).toBe('https://example.com/demo');
    expect(projectLink(null)).toBeNull();
    expect(projectLink('   ')).toBeNull();
    expect(projectLink('скоро')).toBeNull();
    expect(projectLink('javascript:alert(1)')).toBeNull();
  });

  it('hides description blocks that have no text', () => {
    const result = visibleSections([
      { heading: 'Задача и аудитория', body: 'Текст' },
      { heading: 'Дальнейшее развитие', body: '  ' },
    ]);
    expect(result.map((s) => s.heading)).toEqual(['Задача и аудитория']);
    expect(visibleSections(null)).toEqual([]);
  });

  it('skips screenshots without an image', () => {
    const result = visibleScreenshots([
      { src: 'a.jpg', title: 'Главный экран', caption: 'Описание' },
      { src: '', title: 'Пусто', caption: '' },
    ]);
    expect(result).toHaveLength(1);
  });
});
