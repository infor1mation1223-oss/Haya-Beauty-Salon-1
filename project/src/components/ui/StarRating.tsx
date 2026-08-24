import { useState } from 'react';
import { type LucideIcon } from 'lucide-react';

type StarRatingProps = {
  rating: number;
  size?: number;
  className?: string;
  showValue?: boolean;
};

export default function StarRating({ rating, size = 20, className = '', showValue = false }: StarRatingProps) {
  const stars = [1, 2, 3, 4, 5];

  return (
    <div className={`inline-flex items-center gap-1 ${className}`}>
      <div className="flex">
        {stars.map((star) => {
          const filled = star <= Math.floor(rating);
          const half = !filled && star - 0.5 <= rating;
          return (
            <svg
              key={star}
              width={size}
              height={size}
              viewBox="0 0 24 24"
              fill={filled ? 'var(--accent)' : half ? 'url(#half)' : 'none'}
              stroke={filled || half ? 'var(--accent)' : 'var(--border-strong)'}
              strokeWidth="1.5"
              className="shrink-0"
            >
              <defs>
                <linearGradient id="half">
                  <stop offset="50%" stopColor="var(--accent)" />
                  <stop offset="50%" stopColor="transparent" />
                </linearGradient>
              </defs>
              <path d="M12 2l2.9 6.3 6.9.6-5.2 4.6 1.6 6.8L12 17.3 5.8 20.9l1.6-6.8L2.2 8.9l6.9-.6L12 2z" />
            </svg>
          );
        })}
      </div>
      {showValue && (
        <span className="ml-1 text-sm font-medium text-[var(--muted-text)]">
          {rating.toFixed(1)}
        </span>
      )}
    </div>
  );
}
