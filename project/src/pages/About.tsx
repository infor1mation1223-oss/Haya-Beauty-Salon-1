import { motion } from 'framer-motion';
import { Phone, MapPin, Sparkles, Heart, Award, Smile, CalendarHeart, ArrowRight } from 'lucide-react';
import SEO from '@/components/SEO';
import ScrollReveal from '@/components/ui/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import StarRating from '@/components/ui/StarRating';
import { siteConfig, whyChooseUs } from '@/data/siteConfig';

const iconMap: Record<string, typeof Sparkles> = {
  Sparkles, Heart, Award, Smile,
};

export default function About() {
  return (
    <>
      <SEO
        title="About | Haya Beauty Salon in Karachi"
        description="Learn about Haya Beauty Salon in Baldia Town, Karachi. A welcoming beauty salon offering personalized services in an elegant, relaxing environment."
        path="/about"
      />

      {/* Page header */}
      <section className="relative flex min-h-[55vh] items-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/7750137/pexels-photo-7750137.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Spacious salon with elegant interior"
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary-dark)]/90 via-[var(--primary-dark)]/75 to-[var(--primary-dark)]/50" />
        </div>
        <div className="container-luxury relative z-10">
          <ScrollReveal>
            <div className="heading-eyebrow text-[var(--accent-light)]">
              <span className="h-px w-8 bg-current" />
              About Us
            </div>
            <h1 className="mt-3 font-heading text-5xl font-bold leading-tight text-white sm:text-6xl">
              Our Story
            </h1>
            <p className="mt-4 max-w-xl text-lg text-white/75">
              A welcoming beauty salon in Karachi where elegance, care, and confidence come together.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Introduction */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <div className="relative">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="https://images.pexels.com/photos/13068379/pexels-photo-13068379.jpeg?auto=compress&cs=tinysrgb&w=900"
                    alt="Sleek nail salon interior with modern decor"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full border border-[var(--accent)]/20" />
              </div>
            </ScrollReveal>

            <div className="lg:pl-8">
              <SectionHeading
                eyebrow="Welcome"
                title="Welcome to Haya Beauty Salon"
                align="left"
              />
              <p className="mt-5 text-body-lg">
                {siteConfig.name} is a beauty salon located in {siteConfig.address.short}. We are passionate about providing a beauty experience that makes you feel confident, cared for, and truly beautiful.
              </p>
              <p className="mt-4 text-body">
                From the moment you step through our doors, you are greeted by a warm, relaxing atmosphere designed to help you unwind. Whether you are here for a quick treatment or a full beauty session, our focus is on you — your style, your comfort, and your satisfaction.
              </p>
              <div className="mt-6 flex items-center gap-4">
                <StarRating rating={siteConfig.rating} size={20} />
                <span className="text-sm text-[var(--muted-text)]">
                  {siteConfig.rating} / 5 from {siteConfig.reviewCount} reviews
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="section-padding bg-[var(--surface)]">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Our Philosophy"
            title="Beauty with Care and Confidence"
            subtitle="We believe that true beauty comes from feeling confident and cared for."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: 'Customer-First Approach',
                description: 'Your needs and preferences guide everything we do. We listen, we understand, and we deliver.',
              },
              {
                title: 'Relaxing Environment',
                description: 'Our salon is designed to be a calm, welcoming space where you can truly relax and enjoy your beauty experience.',
              },
              {
                title: 'Personalized Experience',
                description: 'Every visit is tailored to you. We take the time to understand what you want and make it happen.',
              },
            ].map((item, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="h-full rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-8 transition-all duration-500 hover:-translate-y-1 hover:shadow-luxury">
                  <div className="mb-4 h-1 w-12 rounded-full bg-[var(--accent)]" />
                  <h3 className="font-heading text-xl font-bold text-[var(--text)]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted-text)]">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="What Makes Us Different"
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {whyChooseUs.map((item, i) => {
              const Icon = iconMap[item.icon] || Sparkles;
              return (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <div className="group h-full rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-8 text-center transition-all duration-500 hover:-translate-y-1 hover:border-[var(--accent)]/30 hover:shadow-luxury">
                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--surface)] transition-colors duration-300 group-hover:bg-[var(--accent)]/10">
                      <Icon className="h-7 w-7 text-[var(--accent)]" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[var(--text)]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[var(--muted-text)]">
                      {item.description}
                    </p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Editorial split */}
      <section className="section-padding bg-[var(--surface)]">
        <div className="container-luxury">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="lg:order-2">
              <SectionHeading
                eyebrow="Experience"
                title="A Salon Designed for You"
                align="left"
              />
              <p className="mt-5 text-body-lg">
                Our salon in {siteConfig.address.short} is more than just a beauty destination — it is a space where you can take a break from your day, feel pampered, and leave looking and feeling your best.
              </p>
              <p className="mt-4 text-body">
                We invite you to experience the {siteConfig.name} difference. Whether you are a first-time visitor or a returning customer, you will always receive the same warm welcome and dedicated service.
              </p>
              <div className="mt-8">
                <Button to="/services" variant="primary" icon={ArrowRight}>
                  Explore Our Services
                </Button>
              </div>
            </div>

            <ScrollReveal className="lg:order-1">
              <div className="relative">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="https://images.pexels.com/photos/7195807/pexels-photo-7195807.jpeg?auto=compress&cs=tinysrgb&w=900"
                    alt="Elegant salon interior with leather chair and mirror"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -bottom-6 -left-6 hidden h-32 w-32 rounded-2xl border border-[var(--accent)]/30 bg-[var(--surface)] md:block">
                  <div className="flex h-full flex-col items-center justify-center p-4 text-center">
                    <MapPin className="h-6 w-6 text-[var(--accent)]" />
                    <span className="mt-2 text-xs font-medium text-[var(--text)]">
                      {siteConfig.address.short}
                    </span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[var(--primary-dark)] to-[var(--primary)] px-8 py-16 text-center sm:px-16 sm:py-20">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--accent)]/10 blur-3xl" />
            <div className="relative">
              <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                Ready to Visit Us?
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-white/70">
                Book your appointment at {siteConfig.name} and experience beauty with confidence.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button to="/booking" variant="secondary" icon={CalendarHeart}>
                  Book an Appointment
                </Button>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium text-white transition-all duration-300 hover:bg-white/10 hover:-translate-y-0.5"
                >
                  <Phone className="h-4 w-4" />
                  {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
