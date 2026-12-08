import { useLocation } from "react-router-dom";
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
  const destination = returnDestination(
    location.state?.profileFrom ?? document.referrer,
    location.pathname,
    lang,
  );

  return (
    <div className="back-card profile-return">
      <a href={destination ?? `/${lang}/`}>
        <span aria-hidden="true">← </span>{destination ? labels[lang].back : labels[lang].home}
      </a>
    </div>
  );
}
