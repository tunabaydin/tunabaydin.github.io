import SiteImage from "../components/SiteImage";
import { useLayoutEffect, useRef } from "react";
import { useLocation, useParams } from "react-router-dom";
import { siteContent } from "../content/siteContent";
import pastLivesVideo from "../../../assets/pastlives/pastlivesnewsmall.mp4";
import AiDisclosureBadge from "../components/AiDisclosureBadge";
import Navbar from "../components/Navbar";
import ArtGallery from "../components/ArtGallery";
import OtherProjects from "../components/OtherProjects";
import { ExhibitionSlide, HomeExhibitions } from "../components/HomeExhibitions";
import HomePurchase from "../components/HomePurchase";
import HomeAbout from "../components/HomeAbout";
import ContactSection from "../components/ContactSection";
import Footer from "../components/Footer";
import useHomepageScrollLoop from "../hooks/useHomepageScrollLoop";
import setupHeroCarousel from "../components/setupHeroCarousel";

const verticalLabels = {
  en: { contact: "Scroll to Contact", creative: "Scroll to Creative" },
  tr: { contact: "İletişim bölümüne kaydır", creative: "Yaratıcı Çalışmalar bölümüne kaydır" },
  no: { contact: "Rull til Kontakt", creative: "Rull til Kreativt arbeid" },
};

export default function Home() {
  const { lang } = useParams();
  const { state } = useLocation();
  const content = siteContent[lang] || siteContent.en;
  const hero = content.hero;

  const carouselRef = useRef(null);
  const backgroundRef = useRef(null);
  const { scrollToSection, openProfile, openPurchaseContact } = useHomepageScrollLoop(carouselRef, lang);
  const arrowLabels = verticalLabels[lang] || verticalLabels.en;

  useLayoutEffect(() => setupHeroCarousel(carouselRef.current, lang, backgroundRef.current), [lang]);

  return (
    <>
      <div className="bg-video" data-cinematic-home={state?.cinematicHome || undefined}>
        <video ref={backgroundRef} data-src="/assets/background.mp4" loop muted playsInline preload="none" />
      </div>

      <Navbar onProfileOpen={openProfile} />

      <section ref={carouselRef} id="top" className="hero-carousel" aria-label="Intro carousel">
        <button
          className="hero-arrow hero-arrow--up"
          type="button"
          aria-label={arrowLabels.contact}
          aria-controls="home-contact"
          onClick={(event) => scrollToSection("contact", event.detail === 0)}
        >
          <span aria-hidden="true" />
        </button>
        <div className="hero-track" id="hero-track">
          <div className="hero-slide" data-type="video">
          <a className="hero-link" href={`/${lang}/pastlives`} aria-label="Past Lives" />

            <div className="hero-media-wrap">
              <video className="hero-media" data-src={pastLivesVideo} loop muted playsInline preload="none" />

              <AiDisclosureBadge
                className="hero-image-ai-disclosure"
                href={`/${lang}/dreamreconstruction/`}
              />
            </div>
            <div className="hero-overlay" />
            <div className="hero-pastlives-copy" aria-hidden="true">
              <h2 className="hero-pastlives-title">{hero.pastLivesTitle}</h2>
              <div className="hero-pastlives-bottom">
                <p className="hero-pastlives-subtitle">{hero.pastLivesSubtitle}</p>
                <p className="hero-pastlives-meta">{hero.pastLivesMeta}</p>
                <p className="hero-pastlives-cta">{hero.pastLivesCta}</p>
              </div>
            </div>
          </div>

          <div className="hero-slide hero-slide--intro" data-type="intro">
            <div className="hero-overlay" />
            <div className="hero-card-wrap">
              <div className="card">
                <h1>{hero.introTitle}</h1>
                <p>{hero.introText1}</p>
                <p>{hero.introText2}</p>
              </div>
            </div>
          </div>

          {lang === "tr" ? (
            <div className="hero-slide hero-slide--intro" data-type="intro">
              <div className="hero-overlay" />
              <div className="hero-card-wrap">
                <div className="card">
                  <h1>Türkçe kullanıcılar için</h1>
                  <p>Daha iyi bir deneyim için</p>
                  <p>otomatik çeviriyi kapatmanızı öneririm.</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="hero-slide hero-slide--intro" data-type="intro">
              <div className="hero-overlay" />
              <div className="hero-card-wrap">
                <div className="card">
                  <h1>{hero.nameTitle}</h1>
                  <p>{hero.nameText1}</p>
                  {hero.nameText2 && <p>{hero.nameText2}</p>}
                  {hero.nameText3 && <p>{hero.nameText3}</p>}

                  {hero.nameImages && (
                    <div className="tona-gallery">
                      {hero.nameImages.map((src, index) => (
                        <SiteImage
                          key={index}
                          src={src}
                          carousel
                          alt={`Tona cup ${index + 1}`}
                          className="tona-gallery-image"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          <ExhibitionSlide lang={lang} />

          <div className="hero-slide hero-slide--intro hero-slide--etsy" data-type="intro">
            <div className="hero-overlay" />
            <div className="hero-card-wrap">
              <div className="card etsy-card">
                <h1>{hero.workTitle}</h1>
                <div className="etsy-photo">
                  <SiteImage
                    src="/assets/art/emulsiondecoration-thumb-960.webp"
                    carousel
                    alt="Emulsion fine art print"
                    className="etsy-feature-image"
                  />
                </div>
                <p>{hero.workText}</p>
                <a
                  href="https://www.etsy.com/shop/TunaBaydinArt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="etsy-shop-link"
                >
                  {hero.workCta}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="hero-controls">
          <div className="hero-dots" id="hero-dots" role="group" aria-label="Carousel pagination">
            <button className="hero-pause" type="button" aria-label="Pause automatic advancement" />
          </div>

          <button
            className="hero-arrow hero-arrow--left"
            id="hero-left"
            type="button"
            aria-label="Previous slide"
          >
            ‹
          </button>

          <button
            className="hero-arrow hero-arrow--right"
            id="hero-right"
            type="button"
            aria-label="Next slide"
          >
            ›
          </button>

          <button className="hero-sound" id="hero-sound" type="button">
            Sound
          </button>
        </div>

        <button
          className="hero-arrow hero-arrow--down"
          type="button"
          aria-label={arrowLabels.creative}
          aria-controls="home-creative"
          onClick={(event) => scrollToSection("creative", event.detail === 0)}
        >
          <span aria-hidden="true" />
        </button>
      </section>

      <section id="home-creative" className="home-creative" aria-labelledby="home-creative-title">
        <h2 id="home-creative-title" className="section-title" tabIndex={-1}>{content.nav.creative}</h2>
        <ArtGallery />
        <HomeExhibitions lang={lang} />
        <OtherProjects />
      </section>
      <HomeAbout lang={lang} labels={content.nav} onProfileOpen={openProfile} />
      <HomePurchase lang={lang} onContact={openPurchaseContact} />
      <ContactSection />
      {/* Replace this legacy anchor with BooksSection when restoring it. */}
      <span id="home-books" aria-hidden="true" />
      <Footer />
    </>
  );
}
