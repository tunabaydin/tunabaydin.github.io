import { exhibitionsContent, upcomingExhibition } from "../content/exhibitionsContent";
import ExhibitionPhoto from "./ExhibitionPhoto";

export function ExhibitionSlide({ lang }) {
  const text = exhibitionsContent[lang];
  return (
    <div className="hero-slide hero-slide--intro" data-type="intro">
      <div className="hero-overlay" />
      <div className="hero-card-wrap">
        <div className="card etsy-card exhibition-announcement">
          <h1>{text.announcement}</h1>
          <ExhibitionPhoto
            src={upcomingExhibition.image}
            alt={upcomingExhibition.venue}
            placeholder={text.awaitingPhoto}
            carousel
          />
          <p>{upcomingExhibition.venue} · {upcomingExhibition.city}</p>
          <p>{text.upcomingDates}</p>
          <a className="etsy-shop-link" href={`/${lang}/exhibitions/`}>{text.view}</a>
        </div>
      </div>
    </div>
  );
}

export function HomeExhibitions({ lang }) {
  const text = exhibitionsContent[lang];
  return (
    <section className="card home-exhibitions" aria-labelledby="home-exhibitions-title">
      <h3 id="home-exhibitions-title">{text.title}</h3>
      <p>{text.announcement}</p>
      <p><strong>{upcomingExhibition.venue} · {upcomingExhibition.city}</strong></p>
      <p>{text.upcomingDates}</p>
      <a href={`/${lang}/exhibitions/`}>{text.view}</a>
    </section>
  );
}
