import { useState } from 'react';
import { Building2 } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  fallbackTitle?: string;
}

export function SmartImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle = 'Aurelia Estates',
}: SmartImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#0B192C] via-[#122844] to-[#1C3556] text-[#EFE1B1] p-6 text-center ${className}`}
      >
        <Building2 className="w-8 h-8 mb-2 opacity-80" strokeWidth={1.5} />
        <span className="font-display text-lg font-medium tracking-tight">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
