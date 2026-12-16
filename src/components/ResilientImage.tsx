import {useState} from 'react';
import {ImageOff} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  title?: string;
  className?: string;
  wrapperClassName?: string;
  loading?: 'eager' | 'lazy';
  transparent?: boolean;
}

export function ResilientImage({
  src,
  alt,
  title,
  className = 'h-full w-full object-cover',
  wrapperClassName = '',
  loading = 'lazy',
  transparent = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#131317] to-[#0A0A0C] p-6 text-center ${wrapperClassName}`}
      >
        <ImageOff className="h-6 w-6 text-[#F87171]" aria-hidden="true" />
        <span className="text-sm font-medium text-[#FFFFFF]">{title || alt}</span>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden ${transparent ? 'bg-transparent' : 'bg-[#131317]'} ${wrapperClassName}`}
    >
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
