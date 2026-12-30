import { useState } from 'react';
import { Smartphone } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  aspectClassName?: string;
  className?: string;
  priority?: boolean;
}

export function MediaFrame({
  src,
  alt,
  aspectClassName = 'aspect-[16/9]',
  className = '',
  priority = false,
}: MediaFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-xl bg-slate-100 border border-slate-200 ${aspectClassName} ${className}`}
    >
      {hasError ? (
        <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50 p-6 text-center text-slate-500">
          <Smartphone className="h-8 w-8 text-blue-700" aria-hidden="true" />
          <span className="max-w-xs text-sm font-medium text-slate-600">{alt}</span>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          onError={() => setHasError(true)}
          className="h-full w-full object-cover"
        />
      )}
    </div>
  );
}
