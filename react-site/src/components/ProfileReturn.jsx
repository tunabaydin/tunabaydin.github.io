import { useContext, useLayoutEffect } from "react";
import { Link, useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { CinematicLinkContext } from "./cinematicLinkContext";
import { localizedLocation } from "../locales";
import { supportedPaths } from "../siteRoutes";

const labels = {
  en: { back: "Back", home: "Back to homepage" },
  tr: { back: "Geri dön", home: "Ana sayfaya dön" },
  no: { back: "Tilbake", home: "Tilbake til forsiden" },
};

function returnDestination(source, currentPath, lang) {
  if (typeof source !== "string" || !source) return null;

  try {
    const previous = new URL(source, window.location.origin);
    if (previous.origin !== window.location.origin) return null;
    const { pathname, search, hash } = localizedLocation(previous, lang);
    const route = pathname.replace(/\/$/, "") + "/";
    if (route === "/" || route === currentPath.replace(/\/$/, "") + "/" || !supportedPaths.has(route)) {
      return null;
    }
    return route + search + hash;
  } catch {
    return null;
  }
}

export default function ProfileReturn({ lang }) {
  const location = useLocation();
  const cinematic = useContext(CinematicLinkContext);
  const destination = returnDestination(
    location.state?.profileFrom ?? document.referrer,
    location.pathname,
    lang,
  );

  const navigate = useNavigate();
  const navigationType = useNavigationType();
  const homepageView = location.state?.homepageView;
  const returningHome = Boolean(homepageView && destination &&
    new URL(destination, window.location.origin).pathname === `/${lang}/`);
  const canGoBack = returningHome && lang === location.state.homeLanguage &&
    Number.isInteger(location.state.homeIndex) && window.history.state?.idx === location.state.homeIndex + 1;

  useLayoutEffect(() => {
    if (returningHome && navigationType === "PUSH") {
      window.history.scrollRestoration = "auto";
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [returningHome, navigationType]);

  const href = destination ?? `/${lang}/`;
  const goesHome = new URL(href, window.location.origin).pathname === `/${lang}/`;

  function handleBack(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return;

    if (goesHome && cinematic?.start(event, () => {
      if (canGoBack) navigate(-1);
      else navigate(href, { state: homepageView ? { homepageView } : undefined });
    })) return;
    if (canGoBack) {
      event.preventDefault();
      navigate(-1);
    }
  }

  const label = <><span aria-hidden="true">←</span>{destination ? labels[lang].back : labels[lang].home}</>;
  return (
    <div className="back-card profile-return">
      {returningHome ? (
        <Link to={destination} state={{ homepageView }} onClick={handleBack}>{label}</Link>
      ) : (
        <a href={href} onClick={handleBack}>{label}</a>
      )}
    </div>
  );
}
