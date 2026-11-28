'use client';
import { useEffect } from 'react';

const idFor = (path: string) => path.replace(/\//g, '') || 'home';

export function ScrollRouter() {
  useEffect(() => {
    const go = (path: string, smooth: boolean) =>
      document
        .getElementById(idFor(path))
        ?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' });

    go(location.pathname, false);

    // Capture phase so we run before Next's <Link> navigation.
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element).closest('a');
      if (!a || e.metaKey || e.ctrlKey || e.shiftKey || a.target || a.origin !== location.origin)
        return;
      if (!document.getElementById(idFor(a.pathname))) return;
      e.preventDefault();
      e.stopPropagation();
      history.pushState(null, '', a.pathname);
      go(a.pathname, true);
    };
    const onPop = () => go(location.pathname, true);
    document.addEventListener('click', onClick, true);
    addEventListener('popstate', onPop);
    return () => {
      document.removeEventListener('click', onClick, true);
      removeEventListener('popstate', onPop);
    };
  }, []);
  return null;
}
