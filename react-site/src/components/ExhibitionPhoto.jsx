import SiteImage from "./SiteImage";

export default function ExhibitionPhoto({ src, alt, placeholder, carousel = false, thumbnailSizes, onLoad }) {
  return (
    <span className="exhibition-photo">
      <span aria-hidden="true">{placeholder}</span>
      {src && (
        <SiteImage
          src={src}
          alt={alt}
          carousel={carousel}
          lazy={!carousel}
          thumbnailSizes={thumbnailSizes}
          onLoad={(event) => {
            event.currentTarget.dataset.ready = "";
            onLoad?.();
          }}
        />
      )}
    </span>
  );
}
