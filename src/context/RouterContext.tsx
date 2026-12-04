import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { RESOURCE_ARTICLES, ROUTE_SEO } from '../data/content';

interface RouterContextValue {
  pathname: string;
  search: string;
  navigate: (to: string) => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  search: '',
  navigate: () => {},
});

function parseUrl(url: string): { pathname: string; search: string } {
  const [pathPart, searchPart] = url.split('?');
  const normalizedPath = pathPart === '/' ? '/' : pathPart.replace(/\/+$/, '') || '/';
  return {
    pathname: normalizedPath,
    search: searchPart ? `?${searchPart}` : '',
  };
}

function updateSeoMetadata(pathname: string) {
  let meta = ROUTE_SEO[pathname];

  if (!meta && pathname.startsWith('/resources/')) {
    const slug = pathname.replace('/resources/', '');
    const article = RESOURCE_ARTICLES.find((a) => a.slug === slug);
    if (article) {
      meta = {
        title: `${article.title} | F.K Construction Ltd`,
        description: article.summary,
      };
    }
  }

  const resolved = meta || ROUTE_SEO['/'];
  document.title = resolved.title;

  const setMeta = (selector: string, attr: string, content: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.setAttribute(attr, content);
    }
  };

  setMeta('meta[name="description"]', 'content', resolved.description);
  setMeta('meta[property="og:title"]', 'content', resolved.title);
  setMeta('meta[property="og:description"]', 'content', resolved.description);
  setMeta('meta[name="twitter:title"]', 'content', resolved.title);
  setMeta('meta[name="twitter:description"]', 'content', resolved.description);
}

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [locationState, setLocationState] = useState(() => ({
    pathname:
      window.location.pathname === '/'
        ? '/'
        : window.location.pathname.replace(/\/+$/, '') || '/',
    search: window.location.search,
  }));

  const navigate = useCallback((to: string) => {
    const { pathname, search } = parseUrl(to);
    const fullTarget = `${pathname}${search}`;
    if (
      pathname !== window.location.pathname ||
      search !== window.location.search
    ) {
      window.history.pushState({}, '', fullTarget);
    }
    setLocationState({ pathname, search });
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setLocationState({
        pathname:
          window.location.pathname === '/'
            ? '/'
            : window.location.pathname.replace(/\/+$/, '') || '/',
        search: window.location.search,
      });
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    updateSeoMetadata(locationState.pathname);
  }, [locationState.pathname]);

  return (
    <RouterContext.Provider value={{ ...locationState, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

interface AppLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  to: string;
}

export function AppLink({ to, onClick, children, ...rest }: AppLinkProps) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0
    ) {
      return;
    }
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
