// src/components/services/ResponsiveImage.jsx

import { assetUrl } from "../../utils/assetUrl";

const getUrl = (url) => {
  if (!url) return "";
  return assetUrl(url);
};

const ResponsiveImage = ({ imageSet, alt, className }) => {
  // Kalau image kosong/null
  if (!imageSet) {
    return <div className={`bg-gray-200 animate-pulse ${className}`}></div>;
  }

  // Kalau imageSet berupa string, misalnya hasil import lokal
  if (typeof imageSet === "string") {
    return (
      <img
        src={getUrl(imageSet)}
        alt={alt || "Image"}
        className={className}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <picture>
      {imageSet.webp && (
        <source
          type="image/webp"
          srcSet={`
            ${getUrl(imageSet.webp.sm)} 400w,
            ${getUrl(imageSet.webp.md)} 800w,
            ${getUrl(imageSet.webp.lg)} 1200w
          `}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      )}

      {imageSet.jpeg && (
        <source
          type="image/jpeg"
          srcSet={`
            ${getUrl(imageSet.jpeg.sm)} 400w,
            ${getUrl(imageSet.jpeg.md)} 800w,
            ${getUrl(imageSet.jpeg.lg)} 1200w
          `}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      )}

      <img
        src={
          getUrl(imageSet.jpeg?.md) ||
          getUrl(imageSet.webp?.md) ||
          getUrl(imageSet.jpeg?.sm) ||
          getUrl(imageSet.webp?.sm)
        }
        alt={alt || imageSet.alt || "Image"}
        className={className}
        loading="lazy"
        decoding="async"
      />
    </picture>
  );
};

export default ResponsiveImage;
