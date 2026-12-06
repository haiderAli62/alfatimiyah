import { useEffect, useState } from 'react';
import { COMPANY_INFO } from '../utilities/servicesData';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * Renders the authentic Al Fatimiyah International logo inside a luminous crest
 * container and strips neutral checkerboard pixels client-side so the dark navy
 * calligraphy and gold typography remain crisp and legible on dark obsidian surfaces.
 */
export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  const [cleanedSrc, setCleanedSrc] = useState<string>(COMPANY_INFO.logoPath);

  useEffect(() => {
    let isMounted = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = COMPANY_INFO.logoPath;

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        ctx.drawImage(img, 0, 0);
        const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
          const r = data[i];
          const g = data[i + 1];
          const b = data[i + 2];
          const maxChannel = Math.max(r, g, b);
          const minChannel = Math.min(r, g, b);
          const saturation = maxChannel - minChannel;

          // Neutral light gray & white checkerboard squares (preserving navy #041B4E and gold #C9972C)
          if (saturation < 16 && minChannel > 175) {
            data[i + 3] = 0;
          } else if (saturation < 18 && minChannel > 150) {
            // Soft alpha feather along neutral anti-aliased edges
            const factor = (175 - minChannel) / 25;
            data[i + 3] = Math.round(255 * Math.max(0, Math.min(1, factor)));
          }
        }

        ctx.putImageData(imageData, 0, 0);
        const transparentUrl = canvas.toDataURL('image/png');
        if (isMounted) {
          setCleanedSrc(transparentUrl);
        }
      } catch {
        // Fallback silently to original image path if canvas access is restricted
      }
    };

    return () => {
      isMounted = false;
    };
  }, []);

  const sizeClasses = {
    sm: 'h-9 px-2 py-1 rounded-lg',
    md: 'h-11 px-2.5 py-1.5 rounded-xl',
    lg: 'h-16 px-4 py-2 rounded-2xl',
  }[size];

  return (
    <div
      className={`inline-flex items-center justify-center bg-[#F8FAFC] border border-[#D4A843]/45 shadow-[0_2px_16px_rgba(99,102,241,0.18)] shrink-0 ${sizeClasses} ${className}`}
    >
      <img
        src={cleanedSrc}
        alt="Al Fatimiyah International official logo"
        referrerPolicy="no-referrer"
        className="h-full w-auto object-contain block"
      />
    </div>
  );
}
