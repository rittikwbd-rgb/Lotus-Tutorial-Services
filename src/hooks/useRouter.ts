import {useCallback, useEffect, useState} from 'react';
import {PageRoute, ROUTE_SEO, SubjectSlug} from '../data/siteContent';

const VALID_ROUTES = new Set<PageRoute>([
  '/',
  '/about',
  '/subjects',
  '/mathematics-tuition',
  '/year-6-sats-preparation',
  '/learning-approach',
  '/contact',
]);

function normalizePath(pathname: string): PageRoute {
  const cleaned = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.has(cleaned as PageRoute)) {
    return cleaned as PageRoute;
  }
  return '/';
}

function readQueryParams(): URLSearchParams {
  return new URLSearchParams(window.location.search);
}

export interface NavigationOptions {
  subject?: SubjectSlug;
  preselectedSubject?: string;
}

export function useRouter() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() =>
    normalizePath(window.location.pathname)
  );
  const [queryParams, setQueryParams] = useState<URLSearchParams>(() =>
    readQueryParams()
  );

  useEffect(() => {
    const handlePopState = () => {
      setCurrentRoute(normalizePath(window.location.pathname));
      setQueryParams(readQueryParams());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((route: PageRoute, options?: NavigationOptions) => {
    const params = new URLSearchParams();
    if (options?.subject) {
      params.set('subject', options.subject);
    }
    if (options?.preselectedSubject) {
      params.set('interest', options.preselectedSubject);
    }
    const queryString = params.toString();
    const targetUrl = queryString ? `${route}?${queryString}` : route;

    window.history.pushState({}, '', targetUrl);
    setCurrentRoute(route);
    setQueryParams(params);
    window.scrollTo({top: 0, behavior: 'smooth'});
  }, []);

  return {currentRoute, queryParams, navigate};
}

export function useDocumentHead(route: PageRoute) {
  useEffect(() => {
    const seo = ROUTE_SEO[route] || ROUTE_SEO['/'];
    document.title = seo.title;

    const setMeta = (selector: string, attribute: string, content: string) => {
      let element = document.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        if (selector.includes('name=')) {
          element.setAttribute('name', attribute);
        } else {
          element.setAttribute('property', attribute);
        }
        document.head.appendChild(element);
      }
      element.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', 'description', seo.description);
    setMeta('meta[name="keywords"]', 'keywords', seo.keywords);
    setMeta('meta[property="og:title"]', 'og:title', seo.title);
    setMeta('meta[property="og:description"]', 'og:description', seo.description);
    setMeta('meta[name="twitter:title"]', 'twitter:title', seo.title);
    setMeta('meta[name="twitter:description"]', 'twitter:description', seo.description);

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      const origin = window.location.origin;
      canonical.setAttribute('href', `${origin}${seo.canonicalPath}`);
    }
  }, [route]);
}
