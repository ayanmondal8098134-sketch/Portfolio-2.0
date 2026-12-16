import {useState} from 'react';
import {ImageOff} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  title,
  className = 'h-full w-full object-cover',
  wrapperClassName = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#17211b] via-[#121a15] to-[#0b110d] p-6 text-center ${wrapperClassName}`}
      >
        <ImageOff className="h-6 w-6 text-[#9aa89d]" aria-hidden="true" />
        <span className="text-sm font-medium text-[#f1f5f0]">{title || alt}</span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#121a15] ${wrapperClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={className}
      />
    </div>
  );
}
