export const SITE_ORIGIN =
  typeof window !== 'undefined' && window.location?.origin
    ? window.location.origin
    : 'https://ffabtoknew-flame.vercel.app';
export const DEFAULT_SOCIAL_IMAGE = `${SITE_ORIGIN}/images/fabtok-vpn-social-preview.jpg`;
export const DEFAULT_SOCIAL_IMAGE_ALT =
  'FabTok VPN Android app preview with USA and UK VPN locations for content creators';

export interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  ogType?: 'website' | 'article';
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
}

function setMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function applyPageSeo({
  title,
  description,
  path,
  ogType = 'website',
  image = DEFAULT_SOCIAL_IMAGE,
  imageAlt = DEFAULT_SOCIAL_IMAGE_ALT,
  noindex = false,
}: PageSeoOptions) {
  document.title = title;

  const normalizedPath = path === '/' ? '/' : path.replace(/\/+$/, '');
  const canonicalUrl = `${SITE_ORIGIN}${normalizedPath}`;
  const absoluteImage = image.startsWith('http')
    ? image
    : new URL(image, `${SITE_ORIGIN}/`).href;

  setMetaTag('name', 'description', description);
  setMetaTag('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');

  // Open Graph metadata
  setMetaTag('property', 'og:type', ogType);
  setMetaTag('property', 'og:title', title);
  setMetaTag('property', 'og:description', description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:image', absoluteImage);
  setMetaTag('property', 'og:image:secure_url', absoluteImage);
  setMetaTag('property', 'og:image:alt', imageAlt);

  // Twitter / X metadata
  setMetaTag('name', 'twitter:title', title);
  setMetaTag('name', 'twitter:description', description);
  setMetaTag('name', 'twitter:url', canonicalUrl);
  setMetaTag('name', 'twitter:image', absoluteImage);
  setMetaTag('name', 'twitter:image:alt', imageAlt);

  // Canonical link (remove on noindex 404 pages to avoid pointing invalid URLs at themselves)
  let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (noindex) {
    if (canonical) {
      canonical.remove();
    }
  } else {
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);
  }
}
