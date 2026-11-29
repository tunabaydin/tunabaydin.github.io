import GalleryImage from "./GalleryImage";
import { Link, useLocation, useParams } from "react-router-dom";
import { siteContent } from "../content/siteContent";


export default function ArtistSection() {
  const { lang } = useParams();
  const { hash } = useLocation();
  const content = siteContent[lang] || siteContent.en;
  const [intro, scientistPage, end] = content.artist.text1;

  return (
    <section id="home-artist">
      <main className="wrap">
        <div className="portrait">
          <GalleryImage src="/tunartist.jpg" alt="Tuna Baydin portrait" priority={hash === "#home-artist"} />
        </div>

        <h1 className="section-title-left">{content.artist.title}</h1>

        <p>{intro}<Link to={`/${lang}/scientist/`}>{scientistPage}</Link>{end}</p>
        <p>{content.artist.text2}</p>
        <p>{content.artist.text3}</p>
        <p>{content.artist.text4}</p>
      </main>
    </section>
  );
}