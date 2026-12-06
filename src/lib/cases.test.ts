import { describe, it, expect } from 'vitest';
import { nextPortfolioProject, projectLink, visibleSections, visibleScreenshots } from './cases';

describe('case page rules', () => {
  const projects = [
    { slug: 'catalog', title: 'Каталог', serviceNumber: 2, sortOrder: 0, isPublished: true },
    { slug: 'luxury-digital', title: 'Студия', serviceNumber: 1, sortOrder: 0, isPublished: true },
    { slug: 'hidden', title: 'Черновик', serviceNumber: 1, sortOrder: 1, isPublished: false },
    { slug: 'accounting', title: 'Бухгалтерия', serviceNumber: 1, sortOrder: 2, isPublished: true },
  ];

  it('opens the next published project without returning to the catalog', () => {
    expect(nextPortfolioProject(projects, 'luxury-digital')?.slug).toBe('accounting');
    expect(nextPortfolioProject(projects, 'accounting')?.slug).toBe('catalog');
  });

  it('continues from the last project to the first', () => {
    expect(nextPortfolioProject(projects, 'catalog')?.slug).toBe('luxury-digital');
  });

  it('has no next project when there is only one published case or current case is missing', () => {
    expect(nextPortfolioProject(projects.slice(0, 1), 'catalog')).toBeNull();
    expect(nextPortfolioProject(projects, 'missing')).toBeNull();
  });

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
