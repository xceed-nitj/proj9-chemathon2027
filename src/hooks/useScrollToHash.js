import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// On every route or hash change: scroll to the #section, or to the top.
// The effect body is in braces on purpose: newer browsers return a Promise
// from scrollTo / scrollIntoView, and returning that from useEffect makes
// React crash when the page unmounts (which broke the navbar between pages).
export default function useScrollToHash() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
}
