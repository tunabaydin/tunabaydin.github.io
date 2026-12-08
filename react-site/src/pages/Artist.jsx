import { useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ProfileReturn from "../components/ProfileReturn";
import SiteImage from "../components/SiteImage";
import { siteContent } from "../content/siteContent";

export default function Artist() {
  const { lang } = useParams();
  const { artist } = siteContent[lang];
  const [intro, scientistPage, end] = artist.text1;

  return (
    <>
      <div className="bg-image artist-background" aria-hidden="true" />
      <Navbar />
      <main id="artist-profile" aria-labelledby="artist-title">
        <div className="artist-return-row">
          <ProfileReturn lang={lang} />
        </div>
        <div className="wrap">
          <div className="portrait">
            <SiteImage src="/tunartist.jpg" alt="Tuna Baydin portrait" fetchPriority="high" />
          </div>
          <h1 id="artist-title" className="section-title-left">{artist.title}</h1>
          <p>{intro}<a href={`/${lang}/scientist/`}>{scientistPage}</a>{end}</p>
          <p>{artist.text2}</p>
          <p>{artist.text3}</p>
          <p>{artist.text4}</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
