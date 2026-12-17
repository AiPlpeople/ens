import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function useScrollToSection() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    let timer: number | undefined;

    const scrollToHash = () => {
      if (!hash) {
        window.scrollTo({ top: 0, left: 0 });
        return;
      }
      const id = hash.replace('#', '');
      const target = document.getElementById(id);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, left: 0 });
      }
    };

    timer = window.setTimeout(scrollToHash, 80);

    return () => {
      if (timer) window.clearTimeout(timer);
    };
  }, [pathname, hash]);
}