import { useLayoutEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { spaceImages } from "../data/spaceImages";
import { CinematicLinkContext } from "./cinematicLinkContext";
import "./CinematicNavigation.css";

export default function CinematicNavigation({ children }) {
  const location = useLocation();
  const navigate = useNavigate();
  const cover = useRef(null);
  const pending = useRef(null);

  function clear() {
    pending.current = null;
    delete cover.current.dataset.phase;
    cover.current.parentElement.style.removeProperty("--cinematic-reveal-duration");
  }

  useLayoutEffect(() => {
    const transition = pending.current;
    if (!transition || location.key === transition.sourceKey) return;

    const destination = new URL(transition.destination, window.location.origin);
    const samePath = location.pathname.replace(/\/$/, "") === destination.pathname.replace(/\/$/, "");
    if (!transition.committed || !samePath || location.search !== destination.search || location.hash !== destination.hash) {
      clear();
      return;
    }
    if (transition.custom) {
      const root = cover.current.parentElement;
      if (/^\/(en|tr|no)\/?$/.test(location.pathname)) {
        // History traversal retains its original entry state. Supply the still beneath its video too.
        root.querySelector(":scope > .bg-video")?.setAttribute("data-cinematic-home", "true");
      } else {
        root.querySelector(":scope > .artist-background")?.setAttribute("data-cinematic-profile", "");
      }
    }
    // Budget for route rendering while still giving the reveal time to breathe.
    const remaining = Math.max(240, Math.min(440, 820 - (performance.now() - transition.startedAt)));
    cover.current.parentElement.style.setProperty("--cinematic-reveal-duration", `${remaining}ms`);
    cover.current.dataset.phase = "entering";
  }, [location]);

  function start(event, commit) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return;
    if (pending.current) {
      event.preventDefault();
      return true;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    event.preventDefault();
    const { pathname, search, hash } = event.currentTarget;
    const returning = /\/welcome\/?$/.test(pathname);
    const spaceIndex = returning ? Math.floor(Math.random() * spaceImages.length) : undefined;
    // Start fetching the incoming background while the outgoing scene is still visible.
    const background = new Image();
    background.src = returning ? spaceImages[spaceIndex].src
      : /\/scientist\/?$/.test(pathname) ? "/assets/science/realemulsion.jpg"
        : "/assets/backgroundphoto_1920x1080.jpg";
    pending.current = {
      state: returning ? { spaceIndex } : { cinematicHome: true },
      sourceKey: location.key,
      destination: pathname + search + hash,
      committed: false,
      custom: commit,
      startedAt: performance.now(),
    };
    cover.current.dataset.phase = "leaving";
    return true;
  }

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
    <CinematicLinkContext.Provider value={start}>
      {children}
      <div ref={cover} className="cinematic-cover" aria-hidden="true" onAnimationEnd={onAnimationEnd} />
    </CinematicLinkContext.Provider>
  );
}
