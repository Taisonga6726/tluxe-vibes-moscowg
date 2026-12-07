import { useEffect } from 'react';

export const SITE_NAME = 'Тонкая Грань';

/** Sets the browser tab title for a page; restores the site title on leave. */
export function usePageTitle(title?: string | null) {
  useEffect(() => {
    if (!title) return;
    const previous = document.title;
    document.title = `${title} — ${SITE_NAME}`;
    return () => { document.title = previous; };
  }, [title]);
}
