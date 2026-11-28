import imageDimensions from "../data/imageDimensions";

export default function SiteImage({ src, lazy = false, carousel = false, ...props }) {
  const [width, height] = imageDimensions[src] || [];
  return (
    <img
      width={width}
      height={height}
      loading={lazy ? "lazy" : undefined}
      decoding={lazy ? "async" : undefined}
      {...props}
      src={carousel ? undefined : src}
      data-src={carousel ? src : undefined}
    />
  );
}
