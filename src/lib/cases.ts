export interface CaseSection {
  heading: string;
  body: string;
}

export interface CaseScreenshot {
  src: string;
  title: string;
  caption: string;
}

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

/** The «Посмотреть проект» button exists only for a real http(s) link. */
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
