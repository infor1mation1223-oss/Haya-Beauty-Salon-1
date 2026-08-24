import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarHeart, Clock, ArrowRight, Tag } from 'lucide-react';
import SEO from '@/components/SEO';
import ScrollReveal from '@/components/ui/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { services, serviceCategories, siteConfig } from '@/data/siteConfig';

export default function Services() {
  const [filter, setFilter] = useState<string>('All');

  const filtered = filter === 'All'
    ? services
    : services.filter((s) => s.category === filter);

  return (
    <>
      <SEO
        title="Services | Haya Beauty Salon Karachi"
        description="Explore beauty services at Haya Beauty Salon in Karachi — hair styling, makeup, facials, bridal beauty, manicure, pedicure, and more. Contact us for pricing."
        path="/services"
      />

      {/* Page header */}
      <section className="relative flex min-h-[50vh] items-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/13068358/pexels-photo-13068358.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Modern salon with beauty product display"
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary-dark)]/90 via-[var(--primary-dark)]/75 to-[var(--primary-dark)]/50" />
        </div>
        <div className="container-luxury relative z-10">
          <ScrollReveal>
            <div className="heading-eyebrow text-[var(--accent-light)]">
              <span className="h-px w-8 bg-current" />
              Our Services
            </div>
            <h1 className="mt-3 font-heading text-5xl font-bold leading-tight text-white sm:text-6xl">
              Beauty Services
            </h1>
            <p className="mt-4 max-w-xl text-lg text-white/75">
              Discover our range of beauty services. Contact us for pricing and to book your appointment.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Category filters */}
      <section className="border-b border-[var(--border)] bg-[var(--surface)] py-6">
        <div className="container-luxury">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {serviceCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all duration-300 ${
                  filter === cat
                    ? 'bg-[var(--primary)] text-white shadow-md'
                    : 'border border-[var(--border-strong)] bg-[var(--surface-elevated)] text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--primary)]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Services grid */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((service, i) => (
              <ScrollReveal key={service.id} delay={i * 0.06}>
                <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-luxury">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.alt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary-dark)]/50 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-[var(--accent)]/90 px-3 py-1 text-xs font-medium text-[var(--primary-dark)]">
                      {service.category}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-heading text-xl font-bold text-[var(--text)] transition-colors group-hover:text-[var(--primary)]">
                      {service.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--muted-text)]">
                      {service.description}
                    </p>

                    <div className="mt-5 space-y-2.5 border-t border-[var(--border)] pt-4">
                      <div className="flex items-center gap-2 text-sm text-[var(--muted-text)]">
                        <Tag className="h-4 w-4 text-[var(--accent)]" />
                        {service.price}
                      </div>
                      {service.duration && (
                        <div className="flex items-center gap-2 text-sm text-[var(--muted-text)]">
                          <Clock className="h-4 w-4 text-[var(--accent)]" />
                          {service.duration}
                        </div>
                      )}
                    </div>

                    <Link
                      to="/booking"
                      className="mt-5 flex items-center justify-center gap-2 rounded-full bg-[var(--primary)] px-5 py-3 text-sm font-medium text-white transition-all duration-300 hover:bg-[var(--primary-dark)] hover:shadow-md"
                    >
                      <CalendarHeart className="h-4 w-4" />
                      Book Now
                    </Link>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-[var(--muted-text)]">No services in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-[var(--surface)]">
        <div className="container-luxury">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface-elevated)] px-8 py-14 text-center shadow-luxury sm:px-16">
            <SectionHeading
              eyebrow="Ready to Book?"
              title="Schedule Your Beauty Appointment"
              subtitle="Contact us for pricing and availability. We look forward to welcoming you."
            />
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Button to="/booking" variant="primary" icon={CalendarHeart}>
                Book an Appointment
              </Button>
              <a
                href={`tel:${siteConfig.phone}`}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] px-7 py-3.5 text-sm font-medium text-[var(--text)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--primary)]"
              >
                Call {siteConfig.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
