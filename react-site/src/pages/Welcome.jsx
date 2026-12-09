import { useContext, useEffect, useId, useRef, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { CinematicLinkContext } from "../components/cinematicLinkContext";
import { languageTags, localizedLocation } from "../locales";
import { spaceImages } from "../data/spaceImages";
import { profileLabels } from "./profileLabels";
import "./Welcome.css";

const labels = {
  en: {
    welcome: "Welcome.",
    question: "What do you feel like doing?",
    art: "Browse art",
    explore: "Explore in any direction",
    about: "Get to know me",
    another: "Show me something else in the universe",
  },
  tr: {
    welcome: "Hoş geldiniz.",
    question: "Ne yapmak istersiniz?",
    art: "Sanat eserlerini keşfet",
    explore: "Dilediğin yönde keşfe çık",
    about: "Beni tanı",
    another: "Evrende başka bir şey göster",
  },
  no: {
    welcome: "Velkommen.",
    question: "Hva har du lyst til å gjøre?",
    art: "Utforsk kunsten",
    explore: "Utforsk i hvilken som helst retning",
    about: "Bli kjent med meg",
    another: "Vis meg noe annet i universet",
  },
};

export default function Welcome() {
  const { lang } = useParams();
  const location = useLocation();
  const transition = useContext(CinematicLinkContext)?.start;
  const currentLang = labels[lang] ? lang : "en";
  const text = labels[currentLang];
  const profile = profileLabels[currentLang];
  const profileReturnState = { profileFrom: location.pathname + location.search + location.hash };
  const submenuId = useId();
  const aboutRef = useRef(null);
  const triggerRef = useRef(null);
  const [menuMode, setMenuMode] = useState(null);
  const menuOpen = menuMode !== null;

  useEffect(() => {
    if (!menuOpen) return;

    function dismissOutside(event) {
      if (!aboutRef.current.contains(event.target)) setMenuMode(null);
    }

    function dismissWithEscape(event) {
      if (event.key !== "Escape") return;
      if (aboutRef.current.contains(document.activeElement)) triggerRef.current.focus();
      setMenuMode(null);
    }

    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("keydown", dismissWithEscape);
    return () => {
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("keydown", dismissWithEscape);
    };
  }, [menuOpen]);

  const [spaceIndex, setSpaceIndex] = useState(
    () => spaceImages[location.state?.spaceIndex]
      ? location.state.spaceIndex
      : Math.floor(Math.random() * spaceImages.length)
  );

  const space = spaceImages[spaceIndex];

  const nextSpace = () => {
    setSpaceIndex(
      (previous) => (previous + 1) % spaceImages.length
    );
  };

  return (
    <main className="welcome-page" data-profile-open={menuOpen ? "" : undefined}>
      <div
        key={space.src}
        className="welcome-background"
        style={{ backgroundImage: `url("${space.src}")` }}
      />

      <div className="welcome-overlay" />

      <nav className="welcome-languages">
        {Object.keys(languageTags).map((language) => (
          <Link
            key={language}
            to={localizedLocation(location, language)}
            className={currentLang === language ? "active" : ""}
          >
            {language.toUpperCase()}
          </Link>
        ))}
      </nav>

      <div className="welcome-content">
        <div className="welcome-heading">
          <div className="welcome-name">Tuna Baydin</div>
          <h1>{text.welcome}</h1>
          <p>{text.question}</p>
        </div>

        <div
          className="welcome-options"
          onPointerLeave={(event) => {
            if (event.pointerType !== "mouse") return;
            const childHasFocus = aboutRef.current.querySelector(".welcome-about-panel :focus-visible");
            setMenuMode((mode) => mode === "hover" ? (childHasFocus ? "manual" : null) : mode);
          }}
        >
          <div
            ref={aboutRef}
            className="welcome-about"
            onPointerEnter={(event) => {
              if (event.pointerType === "mouse") setMenuMode((mode) => mode || "hover");
            }}
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) setMenuMode(null);
            }}
          >
            <button
              ref={triggerRef}
              className="welcome-about-trigger"
              type="button"
              aria-expanded={menuOpen}
              aria-controls={submenuId}
              onClick={(event) => {
                const activation = event.nativeEvent.pointerType === "mouse" ? "hover" : "manual";
                setMenuMode((mode) => {
                  if (mode === "hover") return activation;
                  return mode ? null : activation;
                });
              }}
            >
              {text.about}
            </button>
            <div id={submenuId} className="welcome-about-panel" inert={!menuOpen}>
              <div className="welcome-about-links">
                <Link to={`/${currentLang}/artist/`} state={profileReturnState} onClick={transition}>{profile.artist}</Link>
                <Link to={`/${currentLang}/scientist/`} state={profileReturnState} onClick={transition}>{profile.scientist}</Link>
              </div>
            </div>
          </div>

          <Link to={`/${currentLang}#home-art`} onClick={transition}>{text.art}</Link>
          <Link to={`/${currentLang}`} onClick={transition}>{text.explore}</Link>
          <button type="button" onClick={nextSpace}>{text.another}</button>
        </div>
      </div>

      <div className="welcome-credit">
        <div className="welcome-image-title">{space.title}</div>

        <a href={space.source} target="_blank" rel="noopener noreferrer">
          {space.credit}
        </a>

        {space.acknowledgement && <div>Acknowledgement: {space.acknowledgement}</div>}

        <div className="welcome-license">
          <a
            href="https://creativecommons.org/licenses/by/4.0/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CC BY 4.0
          </a>
          {" · Animated and darkened for display"}
        </div>
      </div>
    </main>
  );
}
