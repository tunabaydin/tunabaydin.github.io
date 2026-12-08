import { profileLabels } from "../pages/profileLabels";
import GalleryImage from "./GalleryImage";

export default function HomeAbout({ lang, labels, onProfileOpen }) {
  const cards = [
    { slug: "artist", title: labels.artist, image: "/tunartist.jpg" },
    { slug: "scientist", title: profileLabels[lang].scientist, image: "/assets/science/tunascientist.jpg" },
    { slug: "about-website", title: labels.aboutWebsite, image: "/assets/backgroundphoto_1920x1080.jpg" },
  ];

  return (
    <section className="home-about" aria-labelledby="home-about-title">
      <h2 id="home-about-title" className="section-title">{labels.about}</h2>
      <div className="home-about-grid">
        {cards.map(({ slug, title, image }) => (
          <a className="gallery-item" href={`/${lang}/${slug}/`} key={slug}
            onClick={slug === "about-website" ? undefined : onProfileOpen}>
            <GalleryImage className="gallery-cover" src={image} />
            <div className="gallery-title">{title}</div>
          </a>
        ))}
      </div>
    </section>
  );
}
