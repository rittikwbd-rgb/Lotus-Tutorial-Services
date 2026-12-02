import {BookOpen} from 'lucide-react';
import {useState} from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  eager?: boolean;
  fallbackTitle?: string;
}

export function ResilientImage({
  src,
  alt,
  className = 'w-full h-full object-cover',
  containerClassName = '',
  eager = false,
  fallbackTitle = 'Lotus Tutorial Services',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#DCE8DD] via-[#FAF8F1] to-[#E9EFE8] text-[#244D40] p-6 text-center ${containerClassName}`}
      >
        <div className="w-12 h-12 rounded-xl border border-[#244D40]/20 bg-[#FAF8F1]/80 flex items-center justify-center mb-3">
          <BookOpen className="w-5 h-5 text-[#244D40]" aria-hidden="true" />
        </div>
        <p className="font-serif text-base font-medium text-[#244D40]">{fallbackTitle}</p>
        <p className="text-xs text-[#303735]/70 mt-1 max-w-xs">{alt}</p>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#DCE8DD]/35 ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
