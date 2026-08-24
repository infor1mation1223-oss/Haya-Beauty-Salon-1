import { Star, Quote, MessageCircle } from 'lucide-react';
import SEO from '@/components/SEO';
import ScrollReveal from '@/components/ui/ScrollReveal';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import StarRating from '@/components/ui/StarRating';
import { siteConfig } from '@/data/siteConfig';

export default function Reviews() {
  return (
    <>
      <SEO
        title="Reviews | Haya Beauty Salon Karachi"
        description="Read customer reviews for Haya Beauty Salon in Baldia Town, Karachi. Rated 4.7 out of 5 based on 6 reviews."
        path="/reviews"
      />

      {/* Page header */}
      <section className="relative flex min-h-[50vh] items-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/7195809/pexels-photo-7195809.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Stylish beauty salon reception"
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary-dark)]/90 via-[var(--primary-dark)]/75 to-[var(--primary-dark)]/50" />
        </div>
        <div className="container-luxury relative z-10">
          <ScrollReveal>
            <div className="heading-eyebrow text-[var(--accent-light)]">
              <span className="h-px w-8 bg-current" />
              Reviews
            </div>
            <h1 className="mt-3 font-heading text-5xl font-bold leading-tight text-white sm:text-6xl">
              Customer Reviews
            </h1>
            <p className="mt-4 max-w-xl text-lg text-white/75">
              We value every customer who visits {siteConfig.name}.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Rating summary */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <ScrollReveal>
              <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface-elevated)] p-10 text-center shadow-luxury sm:p-14">
                <div className="heading-eyebrow justify-center">
                  <span className="h-px w-6 bg-current opacity-50" />
                  Overall Rating
                </div>
                <div className="font-heading text-8xl font-bold text-[var(--text)]">
                  {siteConfig.rating}
                </div>
                <div className="mt-1 text-lg text-[var(--muted-text)]">out of 5</div>
                <div className="mt-5 flex justify-center">
                  <StarRating rating={siteConfig.rating} size={32} />
                </div>
                <p className="mt-5 text-sm text-[var(--muted-text)]">
                  Based on {siteConfig.reviewCount} Reviews
                </p>

                {/* Rating breakdown */}
                <div className="mt-8 space-y-2">
                  {[5, 4, 3, 2, 1].map((star) => (
                    <div key={star} className="flex items-center gap-3">
                      <span className="flex w-12 items-center gap-1 text-sm text-[var(--muted-text)]">
                        {star} <Star className="h-3 w-3 fill-[var(--accent)] text-[var(--accent)]" />
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[var(--surface)]">
                        <div
                          className="h-full rounded-full bg-[var(--accent)]"
                          style={{
                            width: star === 5 ? '70%' : star === 4 ? '20%' : star === 3 ? '10%' : '0%',
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <div className="lg:pl-8">
              <SectionHeading
                eyebrow="What People Say"
                title="Our Customers' Experience"
                align="left"
              />
              <p className="mt-5 text-body-lg">
                We are proud to have earned a {siteConfig.rating} / 5 rating from {siteConfig.reviewCount} customer reviews. Every review reflects a customer who trusted us with their beauty experience at {siteConfig.name}.
              </p>
              <p className="mt-4 text-body">
                We believe in transparency and authentic customer feedback. If you have visited our salon, we would love to hear about your experience.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button to="/contact" variant="primary">
                  Share Your Experience
                </Button>
                <Button to="/booking" variant="secondary">
                  Book a Visit
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews placeholder */}
      <section className="section-padding bg-[var(--surface)]">
        <div className="container-luxury">
          <SectionHeading
            eyebrow="Testimonials"
            title="Customer Reviews"
            subtitle="Individual customer reviews can be displayed here once they are provided."
          />

          <ScrollReveal className="mt-12">
            <div className="rounded-2xl border border-dashed border-[var(--border-strong)] bg-[var(--surface-elevated)] px-8 py-16 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[var(--surface)]">
                <Quote className="h-8 w-8 text-[var(--accent)]" />
              </div>
              <h3 className="font-heading text-xl font-bold text-[var(--text)]">
                Customer reviews can be added here
              </h3>
              <p className="mx-auto mt-3 max-w-md text-sm text-[var(--muted-text)]">
                We are collecting authentic customer reviews. If you have visited {siteConfig.name} and would like to share your experience, please contact us — we would love to feature your review here.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-4">
                <Button to="/contact" variant="secondary" icon={MessageCircle}>
                  Contact Us
                </Button>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] px-7 py-3.5 text-sm font-medium text-[var(--text)] transition-all duration-300 hover:border-[var(--accent)] hover:text-[var(--primary)]"
                >
                  Call {siteConfig.phoneDisplay}
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border)] bg-gradient-to-br from-[var(--primary-dark)] to-[var(--primary)] px-8 py-16 text-center sm:px-16 sm:py-20">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[var(--accent)]/10 blur-3xl" />
            <div className="relative">
              <h2 className="font-heading text-3xl font-bold text-white sm:text-4xl">
                Visit Us and Share Your Story
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-white/70">
                Book your appointment at {siteConfig.name} and experience the difference for yourself.
              </p>
              <div className="mt-8">
                <Button to="/booking" variant="secondary">
                  Book an Appointment
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
