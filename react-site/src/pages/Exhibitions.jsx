import { useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import ExhibitionGallery from "../components/ExhibitionGallery";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import setupWaterBackground from "../components/setupWaterBackground";
import { exhibitionsContent, pastExhibition, upcomingExhibition } from "../content/exhibitionsContent";
import "./AboutWebsite.css";
import "./Exhibitions.css";

export default function Exhibitions() {
  const { lang } = useParams();
  const background = useRef(null);
  const text = exhibitionsContent[lang];
  const place = `${upcomingExhibition.city}, ${text.country}`;

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const water = setupWaterBackground(background.current, motion);
    const frame = requestAnimationFrame(water.start);
    return () => {
      cancelAnimationFrame(frame);
      water.stop();
    };
  }, []);

  return (
    <>
      <div className="bg-video" aria-hidden="true">
        <video ref={background} data-src="/assets/background.mp4" loop muted playsInline preload="none" />
      </div>
      <Navbar />
      <main className="about-website exhibitions-page" aria-labelledby="exhibitions-title">
        <div className="card">
          <h1 id="exhibitions-title">{text.title}</h1>
          <section aria-labelledby="upcoming-exhibitions">
            <h2 id="upcoming-exhibitions">{text.upcoming}</h2>
            <h3>{upcomingExhibition.venue}</h3>
            <p>{place}</p>
            <p>{text.upcomingDates}</p>
            <a href={upcomingExhibition.map}>{text.location}</a>
            <ExhibitionGallery photos={[upcomingExhibition.image]} venue={upcomingExhibition.venue} labels={text} />
          </section>
        </div>
        <section className="card" aria-labelledby="past-exhibitions">
          <h2 id="past-exhibitions">{text.past}</h2>
          <h3>{pastExhibition.venue}</h3>
          <p>{place}</p>
          <p><time dateTime="2026-11-07">{text.pastDate}</time></p>
          <p>{text.event}: {pastExhibition.event}</p>
          <ExhibitionGallery photos={pastExhibition.images} venue={pastExhibition.venue} labels={text} />
          <p>{text.credit}: {pastExhibition.photographer} (<a href={pastExhibition.instagram}>@vtnko</a>)</p>
        </section>
      </main>
      <Footer />
    </>
  );
}
