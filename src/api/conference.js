import axios from 'axios';
import getEnvironment from './getenvironment';

// IIChE-ChEMATHON 2027's id in the AMS conference module (xceed.nitj.ac.in admin panel).
// VITE_CONF_ID in a .env file overrides it (e.g. to point a test build at another conference).
export const CONF_ID = import.meta.env.VITE_CONF_ID || '6b0117a59570b0e3d8a5cd04';

// GET {apiUrl}/conferencemodule/{path}, the same way the MAC2027 site calls AMS.
// Requests are shared: several sections asking for the same path (the event
// dates are used all over the page) make one call. A failed call is not kept.
let apiUrlPromise;
const cache = new Map();
export function confGet(path) {
  if (!cache.has(path)) {
    apiUrlPromise ||= getEnvironment();
    const req = apiUrlPromise
      .then((apiUrl) => axios.get(`${apiUrl}/conferencemodule/${path}`, { withCredentials: true }))
      .then((res) => res.data);
    req.catch(() => cache.delete(path));
    cache.set(path, req);
  }
  return cache.get(path);
}

// Admin-panel nav items → links (from MAC2027 src/components/Navbar/index.jsx).
export function resolveHref(item) {
  if (item.linkType === 'template') return `/${item.templateId || ''}`;
  return item.url || '#';
}

export function mapNavItem(item) {
  return {
    label: item.label,
    href: resolveHref(item),
    isExternal: item.linkType === 'external',
    subItems: item.subItems?.length
      ? [...item.subItems]
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0))
          .map((s) => ({ label: s.label, href: resolveHref(s), isExternal: s.linkType === 'external' }))
      : undefined,
  };
}
