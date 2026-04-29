// src/components/ResponsiveImage.jsx

const ResponsiveImage = ({ imageSet, alt, className }) => {
  // Jika data imageSet belum siap/kosong, render fallback kosong atau skeleton
  if (!imageSet)
    return <div className={`bg-gray-200 animate-pulse ${className}`}></div>;

  return (
    <picture>
      {/* 1. Format Utama (WebP): Browser modern (Chrome, Edge, Firefox) akan memilih ini */}
      {imageSet.webp && (
        <source
          type="image/webp"
          srcSet={`
            ${imageSet.webp.sm} 400w,
            ${imageSet.webp.md} 800w,
            ${imageSet.webp.lg} 1200w
          `}
          // 'sizes' memberi tahu browser estimasi ukuran gambar di layar.
          // Misalnya: Di HP (max-width: 768px), gambar akan memakan 100vw (100% lebar layar).
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      )}

      {/* 2. Format Cadangan (JPEG/PNG): Untuk browser jadul (seperti Safari lama atau IE) */}
      {imageSet.jpeg && (
        <source
          type="image/jpeg"
          srcSet={`
            ${imageSet.jpeg.sm} 400w,
            ${imageSet.jpeg.md} 800w,
            ${imageSet.jpeg.lg} 1200w
          `}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      )}

      {/* 3. Tag Img Fundamental: 
          Wajib ada! Jika browser gagal membaca <source> di atas, 
          atau JS dimatikan, ia akan merender ini. */}
      <img
        src={imageSet.jpeg?.md || imageSet} // Default fallback ke resolusi Medium JPEG
        alt={alt}
        className={className}
        loading="lazy" // Penting: Gambar hanya di-load saat mau muncul di layar (Lazy Loading)
        decoding="async" // Mencegah proses decode gambar mengganggu render UI
      />
    </picture>
  );
};

export default ResponsiveImage;
