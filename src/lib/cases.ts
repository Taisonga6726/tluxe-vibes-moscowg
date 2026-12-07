export interface CaseSection {
  heading: string;
  body: string;
}

export interface CaseScreenshot {
  src: string;
  title: string;
  caption: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  serviceNumber: number;
  sortOrder: number;
  isPublished: boolean;
}

/** Continue through published projects in catalog order; the last returns to the first. */
export const nextPortfolioProject = (projects: PortfolioProject[], currentSlug: string): PortfolioProject | null => {
  const ordered = projects.filter(project => project.isPublished).sort((a, b) =>
    a.serviceNumber - b.serviceNumber || a.sortOrder - b.sortOrder || a.slug.localeCompare(b.slug),
  );
  const currentIndex = ordered.findIndex(project => project.slug === currentSlug);
  if (ordered.length < 2 || currentIndex < 0) return null;
  return ordered[(currentIndex + 1) % ordered.length] ?? null;
};

/** Blocks of the description that have text; empty ones are not shown on the page. */
export const visibleSections = (sections: unknown): CaseSection[] => {
  if (!Array.isArray(sections)) return [];
  return sections.filter(
    (s): s is CaseSection =>
      !!s && typeof s.heading === 'string' && typeof s.body === 'string' &&
      s.heading.trim() !== '' && s.body.trim() !== '',
  );
};

export const visibleScreenshots = (shots: unknown): CaseScreenshot[] => {
  if (!Array.isArray(shots)) return [];
  return shots
    .filter((s) => !!s && typeof s.src === 'string' && s.src.trim() !== '')
    .map((s) => ({ src: s.src, title: s.title ?? '', caption: s.caption ?? '' }));
};

/** Only real http(s) destinations may be opened from a case. */
export const projectLink = (url: string | null | undefined): string | null => {
  const value = url?.trim();
  if (!value) return null;
  try {
    const parsed = new URL(value);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : null;
  } catch {
    return null;
  }
};

/** Every case reserves a project action, inactive until a safe destination is supplied. */
export const projectAction = (url: string | null | undefined) => {
  const href = projectLink(url);
  return { href, disabled: href === null };
};
