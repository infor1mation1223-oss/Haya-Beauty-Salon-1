import { useState } from 'react';
import SEO from '@/components/SEO';
import ScrollReveal from '@/components/ui/ScrollReveal';
import GalleryLightbox from '@/components/GalleryLightbox';
import { galleryItems, galleryCategories } from '@/data/siteConfig';

export default function Gallery() {
  const [filter, setFilter] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = filter === 'All'
    ? galleryItems
    : galleryItems.filter((item) => item.category === filter);

  const handleNavigate = (index: number) => setLightboxIndex(index);

  return (
    <>
      <SEO
        title="Gallery | Haya Beauty Salon Karachi"
        description="View our gallery of beauty salon moments — hair styling, makeup, bridal beauty, salon interior, and more at Haya Beauty Salon in Karachi."
        path="/gallery"
      />

      {/* Page header */}
      <section className="relative flex min-h-[50vh] items-center overflow-hidden pt-20">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/7750124/pexels-photo-7750124.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Bright elegant hair salon interior with round mirrors"
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--primary-dark)]/90 via-[var(--primary-dark)]/75 to-[var(--primary-dark)]/50" />
        </div>
        <div className="container-luxury relative z-10">
          <ScrollReveal>
            <div className="heading-eyebrow text-[var(--accent-light)]">
              <span className="h-px w-8 bg-current" />
              Gallery
            </div>
            <h1 className="mt-3 font-heading text-5xl font-bold leading-tight text-white sm:text-6xl">
              Our Gallery
            </h1>
            <p className="mt-4 max-w-xl text-lg text-white/75">
              A visual journey through our salon — beautiful moments, elegant spaces, and the art of beauty.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Category filters */}
      <section className="border-b border-[var(--border)] bg-[var(--surface)] py-6">
        <div className="container-luxury">
          <div className="flex flex-wrap items-center justify-center gap-3">
            {galleryCategories.map((cat) => (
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

      {/* Masonry grid */}
      <section className="section-padding">
        <div className="container-luxury">
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4 [&>*]:mb-4">
            {filtered.map((item, i) => (
              <ScrollReveal key={item.id} delay={i * 0.04}>
                <button
                  onClick={() => setLightboxIndex(i)}
                  className="group relative block w-full overflow-hidden rounded-xl border border-[var(--border)]"
                  aria-label={`View image: ${item.alt}`}
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 flex items-end bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                    <div className="p-4 text-left">
                      <span className="rounded-full bg-[var(--accent)]/90 px-3 py-1 text-xs font-medium text-[var(--primary-dark)]">
                        {item.category}
                      </span>
                      <p className="mt-2 text-sm text-white/80">
                        {item.alt}
                      </p>
                    </div>
                  </div>
                </button>
              </ScrollReveal>
            ))}
          </div>

          {filtered.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-[var(--muted-text)]">No images in this category yet.</p>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <GalleryLightbox
        images={filtered.map((item) => ({ src: item.src, alt: item.alt }))}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={handleNavigate}
      />
    </>
  );
}
