import { useEffect, useRef, useState } from "react";
import ExhibitionPhoto from "./ExhibitionPhoto";

export default function ExhibitionGallery({ photos, venue, labels }) {
  const [available, setAvailable] = useState([]);
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  const opener = useRef(null);
  const lightboxPhotos = photos.filter(Boolean);
  const thumbnailSizes = photos.length > 1
    ? "auto, (max-width: 560px) calc((90vw - 42px) / 2), (max-width: 736px) calc((90vw - 53px) / 3), 212px"
    : "auto, (max-width: 448px) 85vw, 384px";

  useEffect(() => {
    if (selected && !dialog.current.open) dialog.current.showModal();
  }, [selected]);

  function step(direction) {
    const index = lightboxPhotos.indexOf(selected);
    setSelected(lightboxPhotos[(index + direction + lightboxPhotos.length) % lightboxPhotos.length]);
  }

  function description(src) {
    return `${venue} · ${labels.photo} ${photos.indexOf(src) + 1}`;
  }

  return (
    <>
      <div className={photos.length > 1 ? "exhibition-gallery" : "exhibition-single"}>
        {photos.map((src) => (
          <button
            key={src ?? venue}
            type="button"
            className="exhibition-thumbnail"
            aria-label={available.includes(src) ? description(src) : `${description(src)} · ${labels.awaitingPhoto}`}
            disabled={!available.includes(src)}
            onClick={(event) => {
              opener.current = event.currentTarget;
              setSelected(src);
            }}
          >
            <ExhibitionPhoto src={src} alt="" placeholder={labels.awaitingPhoto} thumbnailSizes={thumbnailSizes}
              onLoad={() => setAvailable((previous) => [...previous, src])}
            />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        className="exhibition-lightbox"
        aria-label={selected ? description(selected) : venue}
        onClose={() => {
          setSelected(null);
          opener.current?.focus();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onKeyDown={(event) => {
          if (lightboxPhotos.length < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
          event.preventDefault();
          step(event.key === "ArrowLeft" ? -1 : 1);
        }}
      >
        {selected && (
          <div className="exhibition-lightbox-content">
            <img src={selected} alt={description(selected)} />
            <div className="exhibition-lightbox-controls">
              <button type="button" disabled={lightboxPhotos.length < 2} onClick={() => step(-1)}>{labels.previous}</button>
              <button type="button" onClick={() => dialog.current.close()}>{labels.close}</button>
              <button type="button" disabled={lightboxPhotos.length < 2} onClick={() => step(1)}>{labels.next}</button>
            </div>
            <span className="exhibition-photo-index" aria-live="polite">{description(selected)}</span>
          </div>
        )}
      </dialog>
    </>
  );
}
