import type { Photo } from '@/lib/photos';

export function Photograph({
  photo,
  sizes,
  priority = false,
  onLoad,
}: {
  photo: Photo;
  sizes: string;
  priority?: boolean;
  onLoad?: () => void;
}) {
  return (
    <picture>
      <source type='image/webp' srcSet={photo.srcSet} sizes={sizes} />
      <img
        onLoad={onLoad}
        src={photo.src}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
      />
    </picture>
  );
}
