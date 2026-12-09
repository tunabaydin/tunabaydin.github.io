import { useContext, useEffect, useRef } from "react";
import { Link, useParams } from "react-router-dom";
import { CinematicLinkContext } from "../components/cinematicLinkContext";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import setupWaterBackground from "../components/setupWaterBackground";
import { siteContent } from "../content/siteContent";
import "./AboutWebsite.css";

export default function AboutWebsite() {
  const transition = useContext(CinematicLinkContext)?.start;
  const { lang } = useParams();
  const background = useRef(null);
  const content = siteContent[lang];
  const [description, feedback, end] = content.aboutWebsite.description;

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
      <main className="about-website" aria-labelledby="about-website-title">
        <div className="card">
          <h1 id="about-website-title">{content.nav.aboutWebsite}</h1>
          <p>{description}<Link to={`/${lang}/#home-contact`} onClick={transition}>{feedback}</Link>{end}</p>
        </div>
      </main>
      <Footer />
    </>
  );
}
