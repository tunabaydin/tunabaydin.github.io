import imageDimensions from "../data/imageDimensions";
import { thumbnailSources } from "../data/imageThumbnails";
import useNearViewport from "../hooks/useNearViewport";

export default function GalleryImage({ src, srcSet, sizes, className, alt = "", priority = false }) {
  const [ref, near] = useNearViewport("24px 0px");
  const [width, height] = imageDimensions[src] || [];

  const image = sizes && !srcSet ? thumbnailSources(src) : { src, srcSet };
  return (
    <img
      ref={ref}
      className={className}
      sizes={sizes}
      srcSet={near ? image.srcSet : undefined}
      src={near ? image.src : undefined}
      width={width}
      height={height}
      alt={alt}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
    />
  );
}
