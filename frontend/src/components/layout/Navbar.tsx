import { useState, useRef, useCallback } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Leaf, Menu, X, ChevronDown } from 'lucide-react';
import { useScrollPosition } from '../../hooks/useScrollPosition';
import Button from '../ui/Button';

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'LDN in Benin', path: '/ldn-benin' },
  {
    label: 'Geoportal',
    children: [
      { label: 'Map', path: '/geoportail' },
      { label: 'Apercu', path: '/apercu' },
    ],
  },
  {
    label: 'Dashboard',
    children: [
      { label: 'Benin LDN Dashboard', path: '/dashboard/ldn' },
      { label: 'PRAIS Dashboard for Benin', path: '/dashboard/prais' },
    ],
  },
  { label: 'Success Stories', path: '/success-stories' },
  { label: 'Resources', path: '/resources' },
  { label: 'Connection', path: '/admin/connexion' },
];

function getLinkColor(path: string, isHome: boolean, isScrolled: boolean, active: boolean) {
  if (active) {
    return isHome && !isScrolled
      ? 'text-accent bg-white/10'
      : 'text-primary bg-primary/5';
  }
  return isHome && !isScrolled
    ? 'text-white/90 hover:text-white hover:bg-white/10'
    : 'text-brown-light hover:text-brown hover:bg-ivory-dark';
}

export default function Navbar() {
  const scrollY = useScrollPosition();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMenuEnter = useCallback((label: string) => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
    setOpenMenu(label);
  }, []);

  const handleMenuLeave = useCallback(() => {
    closeTimer.current = setTimeout(() => setOpenMenu(null), 200);
  }, []);

  const isScrolled = scrollY > 50;
  const isHome = location.pathname === '/';

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'glass shadow-sm'
          : isHome
          ? 'bg-transparent'
          : 'bg-white/95 shadow-sm'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-2 group"
            onClick={() => setMobileOpen(false)}
          >
            <Leaf
              className={`w-7 h-7 transition-colors duration-300 ${
                isHome && !isScrolled ? 'text-accent' : 'text-primary'
              }`}
            />
            <span
              className={`font-heading font-bold text-xl tracking-tight transition-colors duration-300 ${
                isHome && !isScrolled ? 'text-white' : 'text-brown'
              }`}
            >
              UMBRELLA
            </span>
          </Link>

          {/* Desktop navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              'children' in link && link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => handleMenuEnter(link.label)}
                  onMouseLeave={handleMenuLeave}
                >
                  <button
                    className={`flex items-center gap-1 px-4 py-2 rounded-lg font-body font-medium text-sm transition-all duration-200 ${getLinkColor(
                      '',
                      isHome,
                      isScrolled,
                      false
                    )}`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        openMenu === link.label ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openMenu === link.label && (
                    <div className="absolute top-full left-0 pt-2">
                      <div className="bg-white border border-border rounded-lg shadow-lg py-1 min-w-[200px]">
                      {link.children.map((child) => (
                        <Link
                          key={child.path}
                          to={child.path}
                          onClick={() => setOpenMenu(null)}
                          className={`block px-4 py-2 font-body text-sm transition-colors ${
                            isActive(child.path)
                              ? 'text-primary bg-primary/5'
                              : 'text-brown-light hover:text-brown hover:bg-ivory-dark'
                          }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.path}
                  to={link.path!}
                  className={`px-4 py-2 rounded-lg font-body font-medium text-sm transition-all duration-200 ${getLinkColor(
                    link.path!,
                    isHome,
                    isScrolled,
                    isActive(link.path!)
                  )}`}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isHome && !isScrolled
                ? 'text-white hover:bg-white/10'
                : 'text-brown hover:bg-ivory-dark'
            }`}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden transition-all duration-300 overflow-hidden ${
          mobileOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-white border-t border-border px-4 py-4 space-y-1 shadow-lg">
          {navLinks.map((link) =>
            'children' in link && link.children ? (
              <div key={link.label}>
                <button
                  onClick={() => setOpenMenu(openMenu === link.label ? null : link.label)}
                  className="flex items-center justify-between w-full px-4 py-3 rounded-lg font-body font-medium text-brown-light hover:text-brown hover:bg-ivory-dark transition-colors"
                >
                  {link.label}
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      openMenu === link.label ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openMenu === link.label && (
                  <div className="ml-4 space-y-1">
                    {link.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        onClick={() => { setOpenMenu(null); setMobileOpen(false); }}
                        className={`block px-4 py-3 rounded-lg font-body text-sm transition-colors ${
                          isActive(child.path)
                            ? 'text-primary bg-primary/5'
                            : 'text-brown-light hover:text-brown hover:bg-ivory-dark'
                        }`}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.path}
                to={link.path!}
                onClick={() => setMobileOpen(false)}
                className={`block px-4 py-3 rounded-lg font-body font-medium transition-colors ${
                  isActive(link.path!)
                    ? 'text-primary bg-primary/5'
                    : 'text-brown-light hover:text-brown hover:bg-ivory-dark'
                }`}
              >
                {link.label}
              </Link>
            )
          )}
        </div>
      </div>
    </header>
  );
}