import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Phone, Star, MapPin, Clock, ArrowRight, CalendarHeart,
  Sparkles, Heart, Award, Smile, Youtube, MapPin as Pin,
} from 'lucide-react';
import SEO from '@/components/SEO';
import ScrollReveal from '@/components/ui/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';
import StarRating from '@/components/ui/StarRating';
import Button from '@/components/ui/Button';
import { siteConfig, services, whyChooseUs, trustItems, galleryItems } from '@/data/siteConfig';

const iconMap: Record<string, typeof Sparkles> = {
  Sparkles, Heart, Award, Smile,
};

export default function Home() {
  const prefersReduced = useReducedMotion();

  return (
    <>
      <SEO
        title="Haya Beauty Salon | Beauty Salon in Baldia Town Karachi"
        description="Haya Beauty Salon in Baldia Town, Karachi offers a welcoming beauty experience. Book your appointment for hair styling, makeup, facials, bridal beauty, and more."
        path="/"
      />

      {/* ============ HERO ============ */}
      <section className="relative flex min-h-screen items-center overflow-hidden">
        {/* Background image */}
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/13068377/pexels-photo-13068377.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Elegant beauty salon interior"
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary-dark)]/90 via-[var(--primary-dark)]/75 to-[var(--primary-dark)]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary-dark)]/60 via-transparent to-transparent" />
        </div>

        {/* Decorative shapes */}
        <div className="pointer-events-none absolute right-10 top-1/4 h-72 w-72 rounded-full border border-[var(--accent)]/20" />
        <div className="pointer-events-none absolute right-32 top-1/3 h-40 w-40 rounded-full border border-[var(--accent)]/15" />
        <div className="pointer-events-none absolute -left-20 bottom-0 h-96 w-96 rounded-full bg-[var(--accent)]/5 blur-3xl" />

        {/* Content */}
        <div className="container-luxury relative z-10 pt-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="heading-eyebrow text-[var(--accent-light)]"
            >
              <span className="h-px w-8 bg-current" />
              {siteConfig.name}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="font-heading text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              Where Beauty<br />Meets Confidence
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-white/75"
            >
              {siteConfig.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-4 text-sm font-medium text-[var(--primary-dark)] transition-all duration-300 hover:bg-[var(--accent-light)] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[var(--accent)]/30"
              >
                <CalendarHeart className="h-4 w-4" />
                Book an Appointment
              </Link>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-white/10 hover:-translate-y-0.5"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
              className="mt-10 flex items-center gap-6 text-white/80"
            >
              <a href={`tel:${siteConfig.phone}`} className="flex items-center gap-2 transition-colors hover:text-white">
                <Phone className="h-5 w-5 text-[var(--accent-light)]" />
                <span className="text-sm font-medium">{siteConfig.phoneDisplay}</span>
              </a>
              <span className="h-4 w-px bg-white/20" />
              <div className="flex items-center gap-2">
                <StarRating rating={siteConfig.rating} size={16} />
                <span className="text-sm font-medium">{siteConfig.rating} / 5</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block"
        >
          <div className="flex h-10 w-6 items-start justify-center rounded-full border border-white/30 p-1.5">
            <motion.div
              animate={prefersReduced ? {} : { y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-1 rounded-full bg-white/50"
            />
          </div>
        </motion.div>
      </section>

      {/* ============ TRUST STRIP ============ */}
      <section className="border-b border-[var(--border)] bg-[var(--surface)]">
        <div className="container-luxury">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-none lg:grid-cols-4">
            {trustItems.map((item, i) => {
              const icons = [Star, MapPin, Pin, Clock];
              const Icon = icons[i];
              return (
                <ScrollReveal key={i} delay={i * 0.1} className="px-6 py-8 text-center">
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--accent)]/20 bg-[var(--surface-elevated)]">
                    <Icon className="h-5 w-5 text-[var(--accent)]" />
                  </div>
                  <div className="font-heading text-2xl font-bold text-[var(--text)]">
                    {item.value}
                  </div>
                  <div className="mt-1 text-xs uppercase tracking-wider text-[var(--accent)]">
                    {item.label}
                  </div>
                  <div className="mt-0.5 text-sm text-[var(--muted-text)]">
                    {item.sublabel}
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============ ABOUT PREVIEW ============ */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <div className="relative">
                <div className="overflow-hidden rounded-2xl">
                  <img
                    src="https://images.pexels.com/photos/7750114/pexels-photo-7750114.jpeg?auto=compress&cs=tinysrgb&w=900"
                    alt="Spacious contemporary beauty salon interior"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-105"
                    loading="lazy"
                  />
                </div>
                <div className="absolute -bottom-6 -right-6 hidden h-32 w-32 rounded-2xl border border-[var(--accent)]/30 bg-[var(--surface)] md:block">
                  <div className="flex h-full flex-col items-center justify-center p-4 text-center">
                    <StarRating rating={siteConfig.rating} size={14} />
                    <span className="mt-2 font-heading text-2xl font-bold text-[var(--text)]">
                      {siteConfig.rating}
                    </span>
                    <span className="text-xs text-[var(--muted-text)]">
                      {siteConfig.reviewCount} Reviews
                    </span>
                  </div>
                </div>
                <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full border border-[var(--accent)]/20" />
              </div>
            </ScrollReveal>

            <div className="lg:pl-8">
              <SectionHeading
                eyebrow="Our Story"
                title="A Place Where You Feel Beautiful"
                align="left"
              />
              <p className="mt-5 text-body-lg">
                {siteConfig.description}
              </p>
              <p className="mt-4 text-body">
                At {siteConfig.name}, we believe beauty is about confidence. Our welcoming salon in {siteConfig.address.short} offers a relaxing environment where you can unwind and let our team take care of you.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button to="/about" variant="primary" icon={ArrowRight}>
                  Discover Our Story
                </Button>
                <Button to="/gallery" variant="secondary">
                  View Gallery
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ SERVICES PREVIEW ============ */}
      <section className="section-padding bg-[var(--surface)]">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Our Services"
            title="Beauty Services Crafted for You"
            subtitle="Explore our range of beauty services designed to help you look and feel your best."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <ScrollReveal key={service.id} delay={i * 0.08}>
                <Link
                  to="/services"
                  className="group block overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-luxury"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.alt}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--primary-dark)]/60 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-[var(--accent)]/90 px-3 py-1 text-xs font-medium text-[var(--primary-dark)]">
                      {service.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-xl font-bold text-[var(--text)] transition-colors group-hover:text-[var(--primary)]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted-text)]">
                      {service.description}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
                      Learn more
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button to="/services" variant="primary" icon={ArrowRight}>
              View All Services
            </Button>
          </div>
        </div>
      </section>

      {/* ============ WHY CHOOSE US ============ */}
      <section className="section-padding">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Why Choose Us"
            title="The Haya Beauty Experience"
            subtitle="We are committed to making every visit a memorable one."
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

      {/* ============ GALLERY PREVIEW ============ */}
      <section className="section-padding bg-[var(--primary-dark)]">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Gallery"
            title="A Glimpse Into Our World"
            subtitle="Beautiful moments and elegant transformations at Haya Beauty Salon."
            light
          />
          <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
            {galleryItems.slice(0, 8).map((item, i) => (
              <ScrollReveal key={item.id} delay={i * 0.05}>
                <div
                  className={`group relative overflow-hidden rounded-xl ${
                    i === 0 || i === 5 ? 'col-span-2 row-span-2' : ''
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className={`w-full object-cover transition-transform duration-700 group-hover:scale-110 ${
                      i === 0 || i === 5 ? 'aspect-square' : 'aspect-square'
                    }`}
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>
              </ScrollReveal>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--accent)] px-7 py-3.5 text-sm font-medium text-[var(--accent-light)] transition-all duration-300 hover:bg-[var(--accent)] hover:text-[var(--primary-dark)] hover:-translate-y-0.5"
            >
              View Full Gallery
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============ REVIEWS PREVIEW ============ */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface-elevated)] p-10 text-center shadow-luxury">
                <div className="heading-eyebrow justify-center">
                  <span className="h-px w-6 bg-current opacity-50" />
                  Customer Reviews
                </div>
                <div className="font-heading text-7xl font-bold text-[var(--text)]">
                  {siteConfig.rating}
                </div>
                <div className="mt-4 flex justify-center">
                  <StarRating rating={siteConfig.rating} size={28} />
                </div>
                <p className="mt-4 text-[var(--muted-text)]">
                  Based on {siteConfig.reviewCount} Reviews
                </p>
              </div>
            </ScrollReveal>

            <div className="lg:pl-8">
              <SectionHeading
                eyebrow="Reviews"
                title="What Our Customers Say"
                align="left"
              />
              <p className="mt-5 text-body-lg">
                We are proud of our {siteConfig.rating} / 5 rating from {siteConfig.reviewCount} reviews. Every review represents a customer who trusted us with their beauty experience.
              </p>
              <p className="mt-4 text-body">
                We invite you to visit {siteConfig.name} and experience the difference for yourself. Your satisfaction is our priority.
              </p>
              <div className="mt-8">
                <Button to="/reviews" variant="primary" icon={ArrowRight}>
                  Read Reviews
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ YOUTUBE SECTION ============ */}
      <section className="section-padding bg-[var(--surface)]">
        <div className="container-luxury">
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[var(--primary-dark)] to-[var(--primary)] px-8 py-16 text-center sm:px-16 sm:py-20">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--accent)]/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[var(--secondary)]/10 blur-3xl" />

            <div className="relative">
              <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--accent)]/30 bg-white/5">
                <Youtube className="h-8 w-8 text-[var(--accent-light)]" />
              </div>
              <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                Discover Us on YouTube
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-white/70">
                Explore salon content, beauty tips, and more on our YouTube channel.
              </p>
              <a
                href={siteConfig.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-4 text-sm font-medium text-[var(--primary-dark)] transition-all duration-300 hover:bg-[var(--accent-light)] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[var(--accent)]/30"
              >
                <Youtube className="h-4 w-4" />
                Visit Our YouTube Channel
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ============ LOCATION / CONTACT CTA ============ */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Visit Us"
                title="Find Us in Karachi"
                align="left"
              />
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--accent)]/20 bg-[var(--surface)]">
                    <MapPin className="h-5 w-5 text-[var(--accent)]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-[var(--text)]">Address</h3>
                    <p className="mt-1 text-sm text-[var(--muted-text)]">
                      {siteConfig.address.full}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[var(--accent)]/20 bg-[var(--surface)]">
                    <Phone className="h-5 w-5 text-[var(--accent)]" />
                  </div>
                  <div>
                    <h3 className="font-heading text-base font-semibold text-[var(--text)]">Phone</h3>
                    <a
                      href={`tel:${siteConfig.phone}`}
                      className="mt-1 block text-sm text-[var(--muted-text)] transition-colors hover:text-[var(--primary)]"
                    >
                      {siteConfig.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button to="/booking" variant="primary" icon={CalendarHeart}>
                  Book Your Visit
                </Button>
                <Button to="/contact" variant="secondary">
                  Contact Us
                </Button>
              </div>
            </div>

            <ScrollReveal>
              <div className="overflow-hidden rounded-2xl border border-[var(--border)] shadow-luxury">
                <iframe
                  title="Map showing Haya Beauty Salon location in Karachi"
                  src={`https://www.google.com/maps?q=${encodeURIComponent(siteConfig.mapsQuery)}&output=embed`}
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </>
  );
}
