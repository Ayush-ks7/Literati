import React, {
  createContext,
  useContext,
  useState,
  useLayoutEffect,
  useEffect,
} from "react";

interface LocationContextType {
  pathname: string;
  navigate: (to: string) => void;
}

const LocationContext = createContext<LocationContextType>({
  pathname: "/",
  navigate: () => {},
});

export function MemoryRouter({
  initialEntries = ["/"],
  children,
}: {
  initialEntries?: string[];
  children?: React.ReactNode;
}) {
  const [pathname, setPathname] = useState(initialEntries[0] || "/");
  useEffect(() => {
    if (initialEntries[0]) {
      setPathname(initialEntries[0]);
    }
  }, [initialEntries]);

  return (
    <LocationContext.Provider value={{ pathname, navigate: setPathname }}>
      {children}
    </LocationContext.Provider>
  );
}

export function useLocation() {
  const { pathname } = useContext(LocationContext);
  return { pathname, search: "", hash: "", state: null, key: "default" };
}

export function useNavigate() {
  const { navigate } = useContext(LocationContext);
  return navigate;
}

export function Link({
  to,
  children,
  className,
  onClick,
  ...props
}: {
  to: string;
  children?: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent) => void;
  [key: string]: unknown;
}) {
  const { pathname, navigate } = useContext(LocationContext);
  const isActive = pathname === to;
  return (
    <a
      href={to}
      className={className}
      aria-current={isActive ? "page" : undefined}
      onClick={(e) => {
        onClick?.(e);
        if (!e.defaultPrevented) {
          e.preventDefault();
          navigate(to);
        }
      }}
      {...props}
    >
      {children}
    </a>
  );
}

export function Navigate({ to }: { to: string; replace?: boolean }) {
  const { navigate } = useContext(LocationContext);
  useLayoutEffect(() => {
    navigate(to);
  }, [to, navigate]);
  return (
    <LocationContext.Provider value={{ pathname: to, navigate }}>
      <output data-testid="current-path">{to}</output>
    </LocationContext.Provider>
  );
}

export function Routes({ children }: { children?: React.ReactNode }) {
  const { pathname } = useContext(LocationContext);
  const routes = React.Children.toArray(children) as React.ReactElement[];
  const match = routes.find(
    (r) => r.props.path === pathname || r.props.path === "*",
  );
  return <>{match?.props.element}</>;
}

export function Route(_props: { path: string; element: React.ReactNode }) {
  return null;
}
