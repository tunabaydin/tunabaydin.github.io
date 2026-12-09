import { useContext, useState } from "react";
import { Link, useLocation, useParams } from "react-router-dom";
import { languageTags, localizedLocation } from "../locales";
import { exhibitionsContent } from "../content/exhibitionsContent";
import { siteContent } from "../content/siteContent";
import { profileLabels } from "../pages/profileLabels";
import useFixedElementHeight from "../hooks/useFixedElementHeight";
import { CinematicLinkContext } from "./cinematicLinkContext";
import NavDropdown from "./NavDropdown";

const beginningLabels = {
  en: "Back to the beginning",
  tr: "Başlangıca dön",
  no: "Tilbake til begynnelsen",
};

function NavLinks({ lang, onProfileOpen }) {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const { nav } = siteContent[lang];
  const home = `/${lang}/`;
  const groups = [
    {
      id: "creative",
      label: nav.creative,
      items: [
        { href: home + "#home-art", label: nav.art },
        { href: home + "exhibitions/", label: exhibitionsContent[lang].title },
        { href: home + "#home-projects", label: nav.projects },
      ],
    },
    {
      id: "about",
      label: nav.about,
      items: [
        { href: home + "artist/", label: nav.artist, onSelect: onProfileOpen },
        { href: home + "scientist/", label: profileLabels[lang].scientist, onSelect: onProfileOpen },
        { href: home + "about-website/", label: nav.aboutWebsite, divider: true },
      ],
    },
  ];

  return (
    <div className="nav-main">
      <a className="nav-item" href={home + "#top"}>{nav.home}</a>
      {groups.map(({ id, label, items }) => (
        <NavDropdown
          key={id}
          label={label}
          items={items}
          open={activeDropdown === id}
          onOpen={() => setActiveDropdown(id)}
          onClose={() => setActiveDropdown((active) => active === id ? null : active)}
        />
      ))}
      <a className="nav-item" href={home + "#home-contact"}>{nav.contact}</a>
    </div>
  );
}

export default function Navbar({ onProfileOpen }) {
  const { lang = "en" } = useParams();
  const navRef = useFixedElementHeight("--nav-height", lang);
  const location = useLocation();
  const returnToWelcome = useContext(CinematicLinkContext)?.start;
  const isHome = location.pathname.replace(/\/$/, "") === `/${lang}`;

  return (
    <nav ref={navRef} className="top-nav" aria-label="Primary">
      <div className="nav-inner">
        <div className="nav-brand">
          <span className="nav-logo-slot" aria-hidden="true" />
          <a className="nav-item nav-beginning" href={`/${lang}/welcome`} onClick={isHome ? returnToWelcome : undefined}>{beginningLabels[lang]}</a>
        </div>
        <NavLinks key={location.key} lang={lang} onProfileOpen={onProfileOpen} />
        <div className="nav-lang" aria-label="Language">
          {Object.keys(languageTags).map((language) => (
            <Link
              key={language}
              className="nav-item lang-item"
              to={localizedLocation(location, language)}
              state={location.state?.profileFrom ? location.state : undefined}
            >
              {language.toUpperCase()}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
