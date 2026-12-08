import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import seo from '../../seo.config.json';

const setMeta = (selector, attr, value, create) => {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement(create.tag);
    Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
};

// Keeps <title>, description and canonical in sync on client-side navigation.
// The initial HTML for each route is generated at build time by scripts/prerender-seo.mjs.
export default function SeoUpdater() {
  const { pathname } = useLocation();
  useEffect(() => {
    const clean = pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
    const route = seo.routes.find((r) => r.path === clean);
    if (!route) return;
    const url = seo.siteUrl.replace(/\/$/, '') + (route.path === '/' ? '/' : route.path);
    document.title = route.title;
    setMeta('meta[name="description"]', 'content', route.description, { tag: 'meta', attrs: { name: 'description' } });
    setMeta('link[rel="canonical"]', 'href', url, { tag: 'link', attrs: { rel: 'canonical' } });
    setMeta('meta[property="og:title"]', 'content', route.title, { tag: 'meta', attrs: { property: 'og:title' } });
    setMeta('meta[property="og:description"]', 'content', route.description, { tag: 'meta', attrs: { property: 'og:description' } });
    setMeta('meta[property="og:url"]', 'content', url, { tag: 'meta', attrs: { property: 'og:url' } });
  }, [pathname]);
  return null;
}
