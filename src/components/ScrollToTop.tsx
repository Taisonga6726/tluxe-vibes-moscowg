import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** Opens every newly visited page from the top; browser Back/Forward keeps its own position. */
export default function ScrollToTop() {
  const { pathname } = useLocation();
  const navigationType = useNavigationType();
  useEffect(() => {
    if (navigationType !== 'POP') window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname, navigationType]);
  return null;
}
