import imageDimensions from "../data/imageDimensions";
import useNearViewport from "../hooks/useNearViewport";

export default function GalleryImage({ src, className, alt = "", priority = false }) {
  const [ref, near] = useNearViewport("24px 0px");
  const [width, height] = imageDimensions[src] || [];

  return (
    <img
      ref={ref}
      className={className}
      src={near ? src : undefined}
      width={width}
      height={height}
      alt={alt}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}
