import { Phone, MapPin, Youtube, Clock, Navigation, MessageSquare } from 'lucide-react';
import SEO from '@/components/SEO';
import ScrollReveal from '@/components/ui/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';
import ContactForm from '@/components/ContactForm';
import { siteConfig } from '@/data/siteConfig';

export default function Contact() {
  return (
    <>
      <SEO
        title="Contact | Haya Beauty Salon Karachi"
        description="Contact Haya Beauty Salon in Baldia Town, Karachi. Call 03442782872, visit our location, or send us a message."
        path="/contact"
      />

      {/* Page header */}
      <section className="relative flex min-h-[45vh] items-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/7750108/pexels-photo-7750108.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Contemporary salon interior with sleek chairs and vanity mirrors"
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary-dark)]/90 via-[var(--primary-dark)]/75 to-[var(--primary-dark)]/50" />
        </div>
        <div className="container-luxury relative z-10">
          <ScrollReveal>
            <div className="heading-eyebrow text-[var(--accent-light)]">
              <span className="h-px w-8 bg-current" />
              Contact
            </div>
            <h1 className="mt-3 font-heading text-5xl font-bold leading-tight text-white sm:text-6xl">
              Get in Touch
            </h1>
            <p className="mt-4 max-w-xl text-lg text-white/75">
              We would love to hear from you. Reach out with any questions or to book your visit.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact info cards */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {/* Phone */}
            <ScrollReveal>
              <div className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-luxury">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--surface)] transition-colors group-hover:bg-[var(--accent)]/10">
                  <Phone className="h-6 w-6 text-[var(--accent)]" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[var(--text)]">Phone</h3>
                <p className="mt-2 text-sm text-[var(--muted-text)]">
                  Call us for appointments and inquiries
                </p>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="mt-3 block text-base font-medium text-[var(--primary)] transition-colors hover:text-[var(--primary-dark)]"
                >
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </ScrollReveal>

            {/* Address */}
            <ScrollReveal delay={0.1}>
              <div className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-luxury">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--surface)] transition-colors group-hover:bg-[var(--accent)]/10">
                  <MapPin className="h-6 w-6 text-[var(--accent)]" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[var(--text)]">Address</h3>
                <p className="mt-2 text-sm text-[var(--muted-text)]">
                  {siteConfig.address.line1}<br />
                  {siteConfig.address.line2}<br />
                  {siteConfig.address.line3}
                </p>
                <a
                  href={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.mapsQuery)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 flex items-center gap-1.5 text-base font-medium text-[var(--primary)] transition-colors hover:text-[var(--primary-dark)]"
                >
                  <Navigation className="h-4 w-4" />
                  Get Directions
                </a>
              </div>
            </ScrollReveal>

            {/* YouTube */}
            <ScrollReveal delay={0.2}>
              <div className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-luxury">
                <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--surface)] transition-colors group-hover:bg-[var(--accent)]/10">
                  <Youtube className="h-6 w-6 text-[var(--accent)]" />
                </div>
                <h3 className="font-heading text-lg font-bold text-[var(--text)]">YouTube</h3>
                <p className="mt-2 text-sm text-[var(--muted-text)]">
                  Discover salon content on our channel
                </p>
                <a
                  href={siteConfig.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 block text-base font-medium text-[var(--primary)] transition-colors hover:text-[var(--primary-dark)]"
                >
                  Visit Our YouTube Channel
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="section-padding bg-[var(--surface)]">
        <div className="container-luxury">
          <div className="grid gap-10 lg:grid-cols-2">
            {/* Contact form */}
            <div>
              <SectionHeading
                eyebrow="Send a Message"
                title="We'd Love to Hear from You"
                align="left"
              />
              <p className="mb-6 mt-3 text-[var(--muted-text)]">
                Fill out the form below and we will get back to you as soon as possible.
              </p>
              <ContactForm />
            </div>

            {/* Map + info */}
            <div className="space-y-6">
              <ScrollReveal>
                <div className="overflow-hidden rounded-2xl border border-[var(--border)] shadow-luxury">
                  <iframe
                    title="Map showing Haya Beauty Salon location in Karachi"
                    src={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.mapsQuery)}&output=embed`}
                    width="100%"
                    height="350"
                    style={{ border: 0 }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.1}>
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-8">
                  <div className="flex items-center gap-3">
                    <Clock className="h-5 w-5 text-[var(--accent)]" />
                    <h3 className="font-heading text-lg font-bold text-[var(--text)]">
                      Opening Hours
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-[var(--muted-text)]">
                    {siteConfig.openingHours}
                  </p>
                  <div className="mt-5 flex flex-col gap-3 border-t border-[var(--border)] pt-5 sm:flex-row sm:items-center sm:gap-6">
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="flex items-center gap-2 text-sm font-medium text-[var(--primary)] transition-colors hover:text-[var(--primary-dark)]"
                    >
                      <Phone className="h-4 w-4" />
                      {siteConfig.phoneDisplay}
                    </a>
                    <a
                      href={`https://wa.me/${siteConfig.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-medium text-[var(--primary)] transition-colors hover:text-[var(--primary-dark)]"
                    >
                      <MessageSquare className="h-4 w-4" />
                      WhatsApp
                    </a>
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
