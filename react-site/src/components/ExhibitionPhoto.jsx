import SiteImage from "./SiteImage";

export default function ExhibitionPhoto({ src, alt, placeholder, carousel = false, onLoad }) {
  return (
    <span className="exhibition-photo">
      <span aria-hidden="true">{placeholder}</span>
      <SiteImage
        src={src}
        alt={alt}
        carousel={carousel}
        onLoad={(event) => {
          event.currentTarget.dataset.ready = "";
          onLoad?.();
        }}
      />
    </span>
  );
}
