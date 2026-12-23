import { useRef } from 'react';
import { Menu } from 'lucide-react';

export type PageRoute = 'home' | 'events' | 'mun' | 'team' | 'hall-of-fame';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (page: PageRoute) => void;
}

const NAV_ITEMS: { id: PageRoute; label: string; href: string }[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'events', label: 'Events', href: '#events' },
  { id: 'mun', label: 'NITRRMUN', href: '#mun' },
  { id: 'team', label: 'Our Team', href: '#team' },
  { id: 'hall-of-fame', label: 'Hall of Fame', href: '#hall-of-fame' },
];

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const menuRef = useRef<HTMLUListElement>(null);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: PageRoute) => {
    e.preventDefault();
    onNavigate(page);
    const menuEl = menuRef.current;
    if (menuEl && typeof menuEl.hidePopover === 'function') {
      try {
        if (menuEl.matches(':popover-open')) {
          menuEl.hidePopover();
        }
      } catch {
        // Ignore if popover API is unsupported in this runtime
      }
    }
  };

  return (
    <header className="site-header">
      <a href="#main-content" className="skip-link visually-hidden">
        Skip to main content
      </a>
      <div className="header-inner">
        <a
          className="brand-link"
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="Literati — NIT Raipur Home"
        >
          <span className="brand-monogram" aria-hidden="true">
            L
          </span>
          <span className="brand-text">
            <span className="brand-name">Literati</span>
            <span className="brand-sub">NIT Raipur</span>
          </span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <button
            className="menu-button"
            type="button"
            aria-controls="site-menu"
            {...({ popovertarget: 'site-menu', popovertargetaction: 'toggle' } as Record<string, string>)}
          >
            <Menu size={18} aria-hidden="true" />
            <span>Menu</span>
          </button>

          <ul
            ref={menuRef}
            id="site-menu"
            className="site-menu"
            {...({ popover: 'auto' } as Record<string, string>)}
          >
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="nav-link"
                  aria-current={currentPage === item.id ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

