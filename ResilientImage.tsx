import { useState, type CSSProperties } from 'react';
import { Shirt } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  fallbackTitle?: string;
  fallbackColorHex?: string;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  style,
  fallbackTitle,
  fallbackColorHex = '#3B281E',
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 p-4 text-center bg-gradient-to-br from-light-surface-container to-light-surface-container-highest ${className}`}
        style={style}
        role="img"
        aria-label={alt}
      >
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center border border-accent/40 shadow-sm"
          style={{ backgroundColor: fallbackColorHex }}
        >
          <Shirt className="w-7 h-7 text-accent" aria-hidden="true" />
        </div>
        <span className="font-display text-sm text-light-on-surface line-clamp-2">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      style={style}
    />
  );
}
