import { useCallback, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";
import { spaceImages } from "../data/spaceImages";
import { CinematicLinkContext } from "./cinematicLinkContext";
import { redirectForLocation, supportedPaths } from "../siteRoutes";
import "./CinematicNavigation.css";

const isHome = (pathname) => /^\/(en|tr|no)\/?$/.test(pathname);
const isWelcome = (pathname) => /\/welcome\/?$/.test(pathname);
const canonicalPath = (pathname) => pathname.replace(/\/$/, "") + "/";

function pageIdentity({ pathname, search }) {
  const page = canonicalPath(pathname).replace(/^\/(en|tr|no)\//, "/");
  const selection = { "/pastlives/": "chapter", "/recipes/": "recipe" }[page];
  return selection ? page + (new URLSearchParams(search).get(selection) ?? "") : page;
}

function linkFromEvent(event, link) {
  return !event.defaultPrevented && event.button === 0 && !event.metaKey &&
    !event.ctrlKey && !event.shiftKey && !event.altKey &&
    link instanceof HTMLAnchorElement && (!link.target || link.target === "_self") &&
    !link.hasAttribute("download");
}

export default function CinematicNavigation({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const navigationType = useNavigationType();
  const positions = useRef(new Map());
  const cover = useRef(null);
  const pending = useRef(null);

  function clear() {
    pending.current = null;
    delete cover.current.dataset.phase;
    delete cover.current.dataset.portal;
    cover.current.parentElement.style.removeProperty("--cinematic-reveal-duration");
  }

  useLayoutEffect(() => {
    const transition = pending.current;
    if (transition?.sourceKey === location.key) return;

    const arriving = transition?.committed &&
      canonicalPath(location.pathname) === canonicalPath(transition.destination.pathname) &&
      location.search === transition.destination.search && location.hash === transition.destination.hash;
    if (!arriving) {
      if (transition) clear();
      const position = positions.current.get(location.key);
      if (navigationType === "POP" && position !== undefined) {
        window.scrollTo({ top: position, behavior: "instant" });
      }
      return;
    }

    const { pathname, hash } = location;
    const root = cover.current.parentElement;
    root.querySelector(":scope > .bg-video")?.setAttribute("data-cinematic-home", "true");
    root.querySelector(":scope > .bg-image")?.setAttribute("data-cinematic-profile", "");

    const reveal = () => {
      // Include route rendering in the duration budget.
      const elapsed = performance.now() - transition.startedAt;
      const remaining = transition.portal
        ? Math.max(240, Math.min(440, 820 - elapsed))
        : Math.max(200, Math.min(300, 500 - elapsed));
      root.style.setProperty("--cinematic-reveal-duration", `${remaining}ms`);
      cover.current.dataset.phase = "entering";
    };
    if (transition.portal) {
      reveal();
      return;
    }

    if (!isHome(pathname)) {
      const saved = navigationType === "POP" ? positions.current.get(location.key) : undefined;
      const anchor = hash && document.getElementById(hash.slice(1));
      if (anchor && saved === undefined) anchor.scrollIntoView({ behavior: "instant" });
      else window.scrollTo({ top: saved ?? 0, behavior: "instant" });
    }
    const frame = requestAnimationFrame(reveal);
    return () => cancelAnimationFrame(frame);
  }, [location, navigationType]);

  useLayoutEffect(() => {
    if (isHome(location.pathname)) return;
    // Homepage entries are stored by the loop in section-relative coordinates.
    function rememberScroll() {
      positions.current.set(location.key, window.scrollY);
    }
    window.addEventListener("scroll", rememberScroll, { passive: true });
    // A history action can precede the next scroll event.
    window.addEventListener("popstate", rememberScroll);
    return () => {
      window.removeEventListener("scroll", rememberScroll);
      window.removeEventListener("popstate", rememberScroll);
    };
  }, [location.key, location.pathname]);

  const begin = useCallback((href, commit) => {
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return;
    const destination = redirectForLocation(url) ?? url;
    const { pathname, search, hash } = destination;
    if (!supportedPaths.has(canonicalPath(pathname)) ||
        pageIdentity(destination) === pageIdentity(location)) return;
    if (pending.current) return true;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const returning = isWelcome(pathname);
    const portal = (returning && isHome(location.pathname)) ||
      (isHome(pathname) && isWelcome(location.pathname));
    const spaceIndex = returning ? Math.floor(Math.random() * spaceImages.length) : undefined;
    const background = new Image();
    background.src = returning ? spaceImages[spaceIndex].src
      : /\/scientist\/?$/.test(pathname) ? "/assets/science/realemulsion.jpg"
        : /\/pastlives\/?$/.test(pathname) ? "/assets/pastlives/cave.webp"
          : "/assets/backgroundphoto_1920x1080.jpg";

    if (!isHome(location.pathname)) {
      positions.current.set(location.key, window.scrollY);
      window.history.scrollRestoration = "manual";
    }
    pending.current = {
      state: {
        ...(returning ? { spaceIndex } : { cinematicHome: true }),
        ...(/\/(artist|scientist)\/?$/.test(pathname) && {
          profileFrom: location.pathname + location.search + location.hash,
        }),
      },
      sourceKey: location.key,
      destination: { pathname, search, hash },
      committed: false,
      custom: commit,
      portal,
      startedAt: performance.now(),
    };
    if (portal) cover.current.dataset.portal = "";
    cover.current.dataset.phase = "leaving";
    return true;
  }, [location]);

  const start = useCallback((event, commit) => {
    const link = event.currentTarget;
    if (!linkFromEvent(event, link) || !begin(link.href, commit)) return;
    event.preventDefault();
    return true;
  }, [begin]);

  useLayoutEffect(() => {
    function handleLink(event) {
      const link = event.target.closest?.("a[href]");
      if (linkFromEvent(event, link) && begin(link.href)) event.preventDefault();
    }
    document.addEventListener("click", handleLink);
    return () => document.removeEventListener("click", handleLink);
  }, [begin]);

  function onAnimationEnd(event) {
    if (event.target !== cover.current || !pending.current) return;
    if (event.animationName === "cinematic-darken" && !pending.current.committed) {
      cover.current.dataset.phase = "covered";
      pending.current.committed = true;
      if (pending.current.custom) pending.current.custom();
      else navigate(pending.current.destination, { state: pending.current.state });
    } else if (event.animationName === "cinematic-reveal") {
      clear();
    }
  }

  return (
    <CinematicLinkContext.Provider value={{ start, begin }}>
      {children}
      <div ref={cover} className="cinematic-cover" aria-hidden="true" onAnimationEnd={onAnimationEnd} />
    </CinematicLinkContext.Provider>
  );
}
