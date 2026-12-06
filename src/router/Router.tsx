import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';

export type PagePath =
  | '/'
  | '/about'
  | '/skills'
  | '/projects'
  | '/certificates'
  | '/achievements'
  | '/freelancing'
  | '/contact';

export interface RouteMeta {
  path: PagePath;
  label: string;
  title: string;
}

export const PAGE_ROUTES: readonly RouteMeta[] = [
  { path: '/', label: 'Home', title: 'Karthika R — Illustrated Developer Portfolio' },
  { path: '/about', label: 'About', title: 'About — Karthika R' },
  { path: '/skills', label: 'Skills', title: 'Skills — Karthika R' },
  { path: '/projects', label: 'Projects', title: 'Projects — Karthika R' },
  { path: '/certificates', label: 'Certificates', title: 'Certificates — Karthika R' },
  { path: '/achievements', label: 'Achievements', title: 'Achievements — Karthika R' },
  { path: '/freelancing', label: 'Freelancing', title: 'Freelancing — Karthika R' },
  { path: '/contact', label: "Let's Connect", title: "Let's Connect — Karthika R" },
] as const;

const VALID_PATHS = new Set<string>(PAGE_ROUTES.map((r) => r.path));

function normalizePath(raw: string): PagePath {
  const cleaned = raw.length > 1 ? raw.replace(/\/+$/, '') : raw;
  if (VALID_PATHS.has(cleaned)) return cleaned as PagePath;
  return '/';
}

interface RouterContextValue {
  path: PagePath;
  navigate: (to: PagePath) => void;
}

const RouterContext = createContext<RouterContextValue>({
  path: '/',
  navigate: () => {},
});

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState<PagePath>(() =>
    normalizePath(window.location.pathname)
  );

  useEffect(() => {
    const meta = PAGE_ROUTES.find((r) => r.path === path);
    if (meta) document.title = meta.title;
  }, [path]);

  useEffect(() => {
    const onPopState = () => {
      setPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (to: PagePath) => {
      const target = normalizePath(to);
      if (target !== path) {
        window.history.pushState({}, '', target);
        setPath(target);
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [path]
  );

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}
