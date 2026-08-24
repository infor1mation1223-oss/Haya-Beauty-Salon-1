import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, CalendarHeart } from 'lucide-react';
import { navLinks, siteConfig } from '@/data/siteConfig';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const isTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          isTransparent
            ? 'bg-transparent'
            : 'border-b border-[var(--border)] bg-[var(--background)]/85 backdrop-blur-xl shadow-sm'
        }`}
      >
        <div className="container-luxury">
          <div className="flex h-20 items-center justify-between">
            {/* Logo */}
            <Link to="/" className="group flex items-center gap-2.5" aria-label={`${siteConfig.name} home`}>
              <div className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 ${
                isTransparent ? 'border-white/40' : 'border-[var(--accent)]'
              }`}>
                <span className={`font-heading text-lg font-bold ${isTransparent ? 'text-white' : 'text-[var(--primary)]'}`}>
                  H
                </span>
              </div>
              <div className="flex flex-col leading-none">
                <span className={`font-heading text-lg font-bold tracking-tight ${isTransparent ? 'text-white' : 'text-[var(--text)]'}`}>
                  {siteConfig.name}
                </span>
                <span className={`text-[10px] uppercase tracking-[0.2em] ${isTransparent ? 'text-white/70' : 'text-[var(--accent)]'}`}>
                  Beauty Salon
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
              {navLinks.map((link) => {
                const active = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                      isTransparent
                        ? active ? 'text-white' : 'text-white/80 hover:text-white'
                        : active ? 'text-[var(--primary)]' : 'text-[var(--text)] hover:text-[var(--primary)]'
                    }`}
                  >
                    {link.label}
                    {active && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-1/2 h-0.5 -translate-x-1/2 rounded-full bg-[var(--accent)]"
                        style={{ width: '20px' }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-3">
              <a
                href={`tel:${siteConfig.phone}`}
                className={`hidden items-center gap-2 text-sm font-medium transition-colors duration-200 md:flex ${
                  isTransparent ? 'text-white/90 hover:text-white' : 'text-[var(--text)] hover:text-[var(--primary)]'
                }`}
              >
                <Phone className="h-4 w-4" />
                {siteConfig.phoneDisplay}
              </a>
              <Link
                to="/booking"
                className="hidden items-center gap-2 rounded-full bg-[var(--primary)] px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-[var(--primary-dark)] hover:shadow-lg hover:shadow-[var(--primary)]/30 hover:-translate-y-0.5 sm:inline-flex"
              >
                <CalendarHeart className="h-4 w-4" />
                Book Appointment
              </Link>

              {/* Mobile hamburger */}
              <button
                onClick={() => setMobileOpen(true)}
                className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors lg:hidden ${
                  isTransparent ? 'border-white/40 text-white' : 'border-[var(--border-strong)] text-[var(--text)]'
                }`}
                aria-label="Open menu"
                aria-expanded={mobileOpen}
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed right-0 top-0 z-50 h-full w-[85%] max-w-sm bg-[var(--background)] shadow-2xl lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
            >
              <div className="flex h-20 items-center justify-between border-b border-[var(--border)] px-6">
                <span className="font-heading text-lg font-bold text-[var(--text)]">
                  {siteConfig.name}
                </span>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--text)] transition-colors hover:bg-[var(--surface)]"
                  aria-label="Close menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="flex flex-col gap-1 px-4 py-6" aria-label="Mobile navigation">
                {navLinks.map((link, i) => {
                  const active = location.pathname === link.path;
                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * i + 0.1 }}
                    >
                      <Link
                        to={link.path}
                        className={`flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium transition-colors ${
                          active
                            ? 'bg-[var(--primary)] text-white'
                            : 'text-[var(--text)] hover:bg-[var(--surface)]'
                        }`}
                      >
                        {link.label}
                        <span className={`text-xs ${active ? 'text-white/60' : 'text-[var(--accent)]'}`}>
                          0{i + 1}
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </nav>

              <div className="mt-auto border-t border-[var(--border)] px-6 py-6">
                <Link
                  to="/booking"
                  className="btn-primary w-full"
                >
                  <CalendarHeart className="h-4 w-4" />
                  Book Appointment
                </Link>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="mt-3 flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-3 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface)]"
                >
                  <Phone className="h-4 w-4" />
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
