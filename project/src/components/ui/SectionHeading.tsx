import { type ReactNode } from 'react';
import ScrollReveal from './ScrollReveal';

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  align?: 'left' | 'center';
  className?: string;
  light?: boolean;
};

export default function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  className = '',
  light = false,
}: SectionHeadingProps) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const textColor = light ? 'text-white' : 'text-[var(--text)]';
  const subColor = light ? 'text-white/70' : 'text-[var(--muted-text)]';
  const accentColor = light ? 'text-[var(--accent-light)]' : 'text-[var(--accent)]';

  return (
    <ScrollReveal className={`max-w-2xl ${alignClass} ${className}`}>
      {eyebrow && (
        <div className={`heading-eyebrow ${accentColor}`}>
          <span className="h-px w-6 bg-current opacity-50" />
          {eyebrow}
        </div>
      )}
      <h2 className={`font-heading text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-5xl ${textColor}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed sm:text-lg ${subColor}`}>
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
