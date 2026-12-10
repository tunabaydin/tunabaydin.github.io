import imageDimensions from "../data/imageDimensions";
import { thumbnailSources } from "../data/imageThumbnails";

export default function SiteImage({ src, lazy = false, carousel = false, thumbnailSizes, ...props }) {
  const [width, height] = imageDimensions[src] || [];
  const image = thumbnailSizes && !carousel ? thumbnailSources(src) : { src };
  return (
    <img
      width={width}
      height={height}
      loading={lazy ? "lazy" : undefined}
      decoding={lazy ? "async" : undefined}
      sizes={image.srcSet ? thumbnailSizes : undefined}
      srcSet={image.srcSet}
      {...props}
      src={carousel ? undefined : image.src}
      data-src={carousel ? image.src : undefined}
    />
  );
}
