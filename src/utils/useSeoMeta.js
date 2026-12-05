import { useEffect } from 'react';

export function useSeoMeta({ title, description, canonicalPath = '/', noIndex = false }) {
  useEffect(() => {
    const fullTitle = title
      ? `${title} | KrishiFusion AI`
      : 'KrishiFusion AI | Smart Integrated Farming Planner for Bihar Farmers';
    document.title = fullTitle;

    const setMeta = (attrName, attrValue, content) => {
      if (!content) return;
      let tag = document.querySelector(`meta[${attrName}="${attrValue}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attrName, attrValue);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    };

    if (description) {
      setMeta('name', 'description', description);
      setMeta('property', 'og:description', description);
      setMeta('name', 'twitter:description', description);
    }

    setMeta('property', 'og:title', fullTitle);
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'robots', noIndex ? 'noindex, nofollow' : 'index, follow');

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical && typeof window !== 'undefined') {
      canonical.setAttribute('href', `${window.location.origin}${canonicalPath}`);
    }
  }, [title, description, canonicalPath, noIndex]);
}
