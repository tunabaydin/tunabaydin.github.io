import { artData } from "../data/artData";
import GalleryImage from "./GalleryImage";
import { useLocation, useParams } from "react-router-dom";
import { siteContent } from "../content/siteContent";
// Match the gallery's column count, gutters, and maximum content width.
const gallerySizes = [
  "(max-width: 315px) calc(100vw - 2 * clamp(12px, 4vw, 24px))",
  "(max-width: 482px) calc((100vw - 2 * clamp(12px, 4vw, 24px) - clamp(10px, 2.5vw, 18px)) / 2)",
  "(max-width: 657px) calc((100vw - 2 * clamp(12px, 4vw, 24px) - 2 * clamp(10px, 2.5vw, 18px)) / 3)",
  "(max-width: 800px) calc((100vw - 48px - 3 * clamp(10px, 2.5vw, 18px)) / 4)",
  "(max-width: 991px) calc((100vw - 88px) / 3)",
  "min(257px, calc((100vw - 112px) / 4))",
].join(", ");

export default function ArtGallery() {
  const { lang } = useParams();
  const { hash } = useLocation();
  const content = siteContent[lang] || siteContent.en;
  const currentLang = lang || "en";
  return (
    <section id="home-art">
      <h3 className="section-title">{content.sections.art}</h3>

      <div className="gallery">
        {artData.map((artwork, index) => (
          <a
            key={artwork.slug}
            className="gallery-item"
            href={`/${currentLang}/${artwork.slug}/`}
          >
            <GalleryImage
              className="gallery-cover"
              src={artwork.image}
              srcSet={artwork.imageSrcSet}
              sizes={artwork.imageSrcSet ? gallerySizes : undefined}
              priority={hash === "#home-art" && index < 4}
            />

            <div className="gallery-title">
              <span className="title-text">{artwork.title}</span>
              <span
                role="img"
                aria-label={artwork.available ? content.detail.available : content.detail.notAvailable}
                className={`status-dot ${
                  artwork.available ? "available" : "unavailable"
                }`}
              ></span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}