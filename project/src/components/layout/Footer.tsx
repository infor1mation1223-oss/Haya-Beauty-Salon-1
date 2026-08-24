import { Link } from 'react-router-dom';
import { Phone, MapPin, Youtube, CalendarHeart, ArrowUp } from 'lucide-react';
import { siteConfig, navLinks } from '@/data/siteConfig';

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative overflow-hidden bg-[var(--primary-dark)] text-white">
      {/* Decorative gradient */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--primary-dark)] via-[var(--primary)] to-[var(--primary-dark)] opacity-90" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--accent)]/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[var(--secondary)]/10 blur-3xl" />

      <div className="relative container-luxury">
        {/* CTA strip */}
        <div className="border-b border-white/10 py-12 text-center">
          <h3 className="font-heading text-2xl font-bold sm:text-3xl">
            Ready to feel your best?
          </h3>
          <p className="mt-2 text-white/70">Book your appointment today.</p>
          <Link
            to="/booking"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-medium text-[var(--primary-dark)] transition-all duration-300 hover:bg-[var(--accent-light)] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[var(--accent)]/30"
          >
            <CalendarHeart className="h-4 w-4" />
            Book Your Appointment
          </Link>
        </div>

        {/* Main footer content */}
        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--accent)]/40">
                <span className="font-heading text-lg font-bold text-[var(--accent-light)]">H</span>
              </div>
              <span className="font-heading text-lg font-bold">{siteConfig.name}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-white/60">
              {siteConfig.description}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-[var(--accent-light)]">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-[var(--accent-light)]">
              Contact
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex items-start gap-2.5 text-sm text-white/60 transition-colors hover:text-white"
                >
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-light)]" />
                  {siteConfig.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-white/60">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-light)]" />
                <span>
                  {siteConfig.address.line1}<br />
                  {siteConfig.address.line2}<br />
                  {siteConfig.address.line3}
                </span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-heading text-sm font-semibold uppercase tracking-wider text-[var(--accent-light)]">
              Connect
            </h4>
            <ul className="mt-4 space-y-3">
              <li>
                <a
                  href={siteConfig.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 text-sm text-white/60 transition-colors hover:text-white"
                >
                  <Youtube className="h-4 w-4 shrink-0 text-[var(--accent-light)]" />
                  Visit Our YouTube Channel
                </a>
              </li>
              <li>
                <Link
                  to="/booking"
                  className="flex items-center gap-2.5 text-sm text-white/60 transition-colors hover:text-white"
                >
                  <CalendarHeart className="h-4 w-4 shrink-0 text-[var(--accent-light)]" />
                  Book an Appointment
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-6 sm:flex-row">
          <p className="text-xs text-white/50">
            &copy; 2026 {siteConfig.name}. All rights reserved.
          </p>
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-xs text-white/50 transition-colors hover:text-white"
            aria-label="Scroll to top"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
