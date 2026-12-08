import { useParams } from "react-router-dom";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";
import ProfileReturn from "../components/ProfileReturn";
import { educationDetails, professionalLinks, publications, scientistContent } from "../content/scientistContent";
import "./Scientist.css";

function ProfileEntry({ entry, children }) {
  const [title, institution, dates] = entry;

  return (
    <li>
      <h3>{title}</h3>
      <p>{institution}</p>
      <p className="scientist-meta">{dates}</p>
      {children}
    </li>
  );
}

export default function Scientist() {
  const { lang } = useParams();
  const content = scientistContent[lang];

  return (
    <>
      <Navbar />
      <main className="scientist-profile" aria-labelledby="scientist-name">
        <ProfileReturn lang={lang} />
        <header className="scientist-panel scientist-intro">
          <img
            className="scientist-portrait"
            src="/assets/science/tunascientist.jpg"
            alt={content.portraitAlt}
            width="2676"
            height="4032"
          />
          <div>
            <h1 id="scientist-name">Tuna Baydin, PhD</h1>
            <p className="scientist-meta">{content.location}</p>
            <p>{content.intro}</p>
            <ul className="scientist-highlights">
              {content.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
            <ul className="scientist-links">
              {professionalLinks.map(({ label, href }) => (
                <li key={label}><a href={href}>{label}</a></li>
              ))}
            </ul>
          </div>
        </header>

        <section className="scientist-panel" aria-labelledby="scientist-experience">
          <h2 id="scientist-experience">{content.sections.experience}</h2>
          <ul className="scientist-entries">
            {content.experience.map((entry) => <ProfileEntry key={entry[0]} entry={entry} />)}
          </ul>
        </section>

        <section className="scientist-panel" aria-labelledby="scientist-education">
          <h2 id="scientist-education">{content.sections.education}</h2>
          <ul className="scientist-entries">
            {content.education.map((entry, index) => {
              const { thesis, trialLecture } = educationDetails[index];
              return (
                <ProfileEntry key={entry[0]} entry={entry}>
                  <p>{content.thesis}: <cite lang="en">{thesis}</cite></p>
                  {trialLecture && <p>{content.trialLecture}: <cite lang="en">{trialLecture}</cite></p>}
                </ProfileEntry>
              );
            })}
          </ul>
        </section>

        <section className="scientist-panel" aria-labelledby="scientist-publications">
          <h2 id="scientist-publications">{content.sections.publications}</h2>
          <ol className="scientist-entries scientist-publications" lang="en">
            {publications.map(({ authorsBefore, baydin, authorsAfter, year, title, journal, citation, doi }) => (
              <li key={doi}>
                <p>{authorsBefore}<strong>{baydin}</strong>{authorsAfter} ({year}). {title} <cite>{journal}</cite> {citation}</p>
                <a href={`https://doi.org/${doi}`}>{doi}</a>
              </li>
            ))}
          </ol>
        </section>

        <section className="scientist-panel" aria-labelledby="scientist-certificates">
          <h2 id="scientist-certificates">{content.sections.certificates}</h2>
          <ul className="scientist-entries">
            {content.certificates.map(([title, institution]) => (
              <li key={title}>
                <p><strong>{title}</strong> {institution}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
