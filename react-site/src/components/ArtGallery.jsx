import { artData } from "../data/artData";
import GalleryImage from "./GalleryImage";
import { useLocation, useParams } from "react-router-dom";
import { siteContent } from "../content/siteContent";
export default function ArtGallery() {
  const { lang } = useParams();
  const { hash } = useLocation();
  const content = siteContent[lang] || siteContent.en;
  const currentLang = lang || "en";
  return (
    <section id="home-art">
      <h1 className="section-title">{content.sections.art}</h1>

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