import { Phone, MessageSquare, Clock, CalendarHeart, CheckCircle2 } from 'lucide-react';
import SEO from '@/components/SEO';
import ScrollReveal from '@/components/ui/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';
import BookingForm from '@/components/BookingForm';
import { siteConfig } from '@/data/siteConfig';

export default function Booking() {
  return (
    <>
      <SEO
        title="Book an Appointment | Haya Beauty Salon Karachi"
        description="Book your beauty appointment at Haya Beauty Salon in Baldia Town, Karachi. Choose your service, date, and time. Call 03442782872 for quick booking."
        path="/booking"
      />

      {/* Page header */}
      <section className="relative flex min-h-[45vh] items-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/13068371/pexels-photo-13068371.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Luxurious salon interior with modern cosmetics display"
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary-dark)]/90 via-[var(--primary-dark)]/75 to-[var(--primary-dark)]/50" />
        </div>
        <div className="container-luxury relative z-10">
          <ScrollReveal>
            <div className="heading-eyebrow text-[var(--accent-light)]">
              <span className="h-px w-8 bg-current" />
              Booking
            </div>
            <h1 className="mt-3 font-heading text-5xl font-bold leading-tight text-white sm:text-6xl">
              Book an Appointment
            </h1>
            <p className="mt-4 max-w-xl text-lg text-white/75">
              Schedule your visit to {siteConfig.name}. Fill out the form and we will contact you to confirm.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Booking section */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid gap-10 lg:grid-cols-5">
            {/* Form */}
            <div className="lg:col-span-3">
              <BookingForm />
            </div>

            {/* Info sidebar */}
            <div className="lg:col-span-2">
              <ScrollReveal>
                <div className="space-y-5">
                  {/* Quick contact */}
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 shadow-sm">
                    <h3 className="font-heading text-lg font-bold text-[var(--text)]">
                      Need to Book Quickly?
                    </h3>
                    <p className="mt-2 text-sm text-[var(--muted-text)]">
                      Call or message us directly for faster confirmation.
                    </p>
                    <div className="mt-5 space-y-3">
                      <a
                        href={`tel:${siteConfig.phone}`}
                        className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-elevated)]"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary)]">
                          <Phone className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="text-xs uppercase tracking-wider text-[var(--accent)]">Call</div>
                          <div className="text-sm font-medium text-[var(--text)]">
                            {siteConfig.phoneDisplay}
                          </div>
                        </div>
                      </a>
                      <a
                        href={`https://wa.me/${siteConfig.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] px-4 py-3.5 transition-colors hover:border-[var(--accent)] hover:bg-[var(--surface-elevated)]"
                      >
                        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-600">
                          <MessageSquare className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <div className="text-xs uppercase tracking-wider text-green-600">WhatsApp</div>
                          <div className="text-sm font-medium text-[var(--text)]">
                            Message us
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>

                  {/* What to expect */}
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 shadow-sm">
                    <h3 className="font-heading text-lg font-bold text-[var(--text)]">
                      What to Expect
                    </h3>
                    <ul className="mt-4 space-y-3">
                      {[
                        'Submit your appointment request using the form.',
                        'We will contact you to confirm the date and time.',
                        'Visit us at the scheduled time and enjoy your beauty experience.',
                      ].map((step, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--accent)]/10 text-xs font-bold text-[var(--accent)]">
                            {i + 1}
                          </div>
                          <span className="text-sm text-[var(--muted-text)]">{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Hours */}
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 shadow-sm">
                    <div className="flex items-center gap-3">
                      <Clock className="h-5 w-5 text-[var(--accent)]" />
                      <h3 className="font-heading text-lg font-bold text-[var(--text)]">
                        Opening Hours
                      </h3>
                    </div>
                    <p className="mt-3 text-sm text-[var(--muted-text)]">
                      {siteConfig.openingHours}
                    </p>
                  </div>

                  {/* Location */}
                  <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-6 shadow-sm">
                    <div className="flex items-center gap-3">
                      <CalendarHeart className="h-5 w-5 text-[var(--accent)]" />
                      <h3 className="font-heading text-lg font-bold text-[var(--text)]">
                        Our Location
                      </h3>
                    </div>
                    <p className="mt-3 text-sm text-[var(--muted-text)]">
                      {siteConfig.address.line1}<br />
                      {siteConfig.address.line2}<br />
                      {siteConfig.address.line3}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
