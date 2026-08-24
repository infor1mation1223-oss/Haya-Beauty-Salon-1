import { Phone, CalendarHeart } from 'lucide-react';
import { siteConfig } from '@/data/siteConfig';

export default function MobileStickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t border-[var(--border)] bg-[var(--surface-elevated)]/95 px-4 py-3 backdrop-blur-xl shadow-[0_-4px_20px_-5px_rgba(0,0,0,0.1)] lg:hidden">
      <a
        href={`tel:${siteConfig.phone}`}
        className="flex flex-1 items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] py-3 text-sm font-medium text-[var(--text)] transition-colors hover:bg-[var(--surface)]"
      >
        <Phone className="h-4 w-4 text-[var(--primary)]" />
        Call
      </a>
      <a
        href={`/booking`}
        className="flex flex-[1.5] items-center justify-center gap-2 rounded-full bg-[var(--primary)] py-3 text-sm font-medium text-white transition-colors hover:bg-[var(--primary-dark)]"
      >
        <CalendarHeart className="h-4 w-4" />
        Book Appointment
      </a>
    </div>
  );
}
