import { useContext, useLayoutEffect, useRef } from "react";
import { useLocation, useNavigate, useNavigationType } from "react-router-dom";

import { CinematicLinkContext } from "../components/cinematicLinkContext";

const storageKey = "homepage-scroll-positions";
const formField = "#home-contact :is(input, textarea, select, [contenteditable])";

function readPositions() {
  try {
    return JSON.parse(sessionStorage.getItem(storageKey)) || {};
  } catch {
    return {};
  }
}

function savePosition(key, position) {
  if (!key || !position) return false;
  try {
    const entries = new Map(Object.entries(readPositions()));
    entries.delete(key);
    entries.set(key, position);
    sessionStorage.setItem(storageKey, JSON.stringify(Object.fromEntries([...entries].slice(-32))));
    return true;
  } catch {
    return false;
  }
}

function entryKey() {
  const state = window.history.state;
  if (state?.key) return state.key;
  if (state?.homepageScrollKey) return state.homepageScrollKey;
  const key = `home-${Date.now()}-${Math.random()}`;
  try {
    window.history.replaceState({ ...state, homepageScrollKey: key }, "");
    return key;
  } catch {
    return null;
  }
}

function setupLoop(hero) {
  const root = hero.parentElement;
  const end = root.querySelector("#home-books");
  // Preserve the stored section keys from before Purchase was inserted.
  const sectionKeys = ["#top", ".home-creative", ".home-about", "#home-contact", ".home-purchase"];
  const sections = Array.from(root.querySelectorAll(sectionKeys.join(", ")));
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const listeners = new AbortController();
  const options = { signal: listeners.signal };
  const supported = Boolean(window.ResizeObserver && CSS.supports("translate", "0 1px"));
  const slots = sections.map(element => ({
    element,
    offset: 0,
    key: sectionKeys.findIndex(selector => element.matches(selector)),
  }));
  let cycle = 0;
  let padding = 0;
  let viewport = 0;
  let origin = 0;
  let failed = false;
  let frame = 0;
  let position;
  let key;
  let sectionScroll;
  let sectionScrollTimer;

  const readY = () => window.scrollY;
  const modulo = (value, period) => ((value % period) + period) % period;
  const fieldFocused = () => document.activeElement?.matches(formField);

  function setOffset(slot, offset) {
    if (offset === slot.offset) return;
    slot.offset = offset;
    slot.element.style.translate = offset ? `0 ${offset}px` : "";
  }

  function setPadding(next) {
    padding = next;
    if (next) root.style.setProperty("--homepage-cycle", `${next}px`);
    else root.style.removeProperty("--homepage-cycle");
  }

  function placeSections(y) {
    const center = y - padding + viewport / 2 - origin;
    for (const slot of slots) {
      const turn = padding ? Math.round((center - (slot.start + slot.finish) / 2) / cycle) : 0;
      setOffset(slot, turn * cycle);
    }
  }

  function capture(y) {
    const logicalY = y - padding;
    const relative = padding ? modulo(logicalY, cycle) : Math.max(0, logicalY);
    const slot = slots.findLast(({ start }) => start <= relative) ?? slots[0];
    return { section: slot.key, offset: relative - slot.start };
  }

  function update() {
    frame = 0;
    let y = readY();
    // Leave hysteresis around the middle cycle. Neither visible seam needs a scroll write.
    if (padding && !sectionScroll && !fieldFocused() && (y < cycle * 0.45 || y > cycle * 1.55)) {
      const target = y + Math.round((cycle - y) / cycle) * cycle;
      placeSections(target);
      window.scrollTo({ top: target, behavior: "instant" });
      y = readY();
      if (Math.abs(y - target) > 2) {
        failed = true;
        measure(capture(target), true);
        return;
      }
    }
    placeSections(y);
    position = capture(y);
  }

  function clearSectionScroll() {
    window.clearTimeout(sectionScrollTimer);
    sectionScroll = undefined;
  }

  function finishSectionScroll() {
    const request = sectionScroll;
    clearSectionScroll();
    if (!request) return;
    const y = readY();
    if (request.heading && Math.abs(y - request.top) <= 8 &&
        document.activeElement === request.trigger) {
      request.heading.focus({ preventScroll: true });
    }
    position = capture(y);
    measure();
    queueUpdate();
  }

  function waitForSectionScroll(delay = 180) {
    window.clearTimeout(sectionScrollTimer);
    sectionScrollTimer = window.setTimeout(finishSectionScroll, delay);
  }

  function queueUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function onScroll() {
    if (sectionScroll) {
      if (Math.abs(readY() - sectionScroll.top) <= 2) finishSectionScroll();
      else waitForSectionScroll();
    }
    queueUpdate();
  }

  function moveTo(y) {
    const target = padding + y;
    placeSections(target);
    window.scrollTo({ top: target, behavior: "instant" });
    position = capture(readY());
  }

  function restore(view) {
    const slot = slots.find(({ key }) => key === view?.section);
    const offset = view?.offset;
    moveTo(slot && Number.isFinite(offset)
      ? Math.min(slot.start + offset, slot.finish - 1)
      : 0);
  }

  function measure(view = position, force = false) {
    // Recheck geometry after the arrow animation to avoid cancelling native smooth scroll.
    if (sectionScroll && !force && !motion.matches) return;
    const y = readY();
    const first = hero.getBoundingClientRect().top + y - slots[0].offset - padding;
    const starts = slots.map(({ element, offset }) => (
      element.getBoundingClientRect().top + y - offset - padding - first
    ));
    const length = Math.round(end.getBoundingClientRect().top + y - padding - first);
    const height = window.innerHeight;
    // A section can move to the next turn only while its old and new copies are offscreen.
    const fits = length > 0 && starts.every((start, index) =>
      length - ((starts[index + 1] ?? length) - start) > height + 48,
    );
    const nextPadding = supported && !failed && !motion.matches && fits ? length : 0;
    const changed = force || nextPadding !== padding || length !== cycle ||
      Math.abs(first - origin) > 0.5 ||
      starts.some((start, index) => Math.abs(start - slots[index].start) > 0.5);
    if (!changed && height === viewport) return;
    viewport = height;
    if (!changed) {
      // Mobile toolbar changes can resize the viewport during momentum scrolling.
      update();
      return;
    }

    clearSectionScroll();
    cycle = length;
    origin = first;
    slots.forEach((slot, index) => {
      slot.start = starts[index];
      slot.finish = starts[index + 1] ?? length;
    });

    // Avoid programmatic scroll writes while the form has focus, including keyboard resizes.
    if (fieldFocused()) {
      placeSections(y);
      position = capture(y);
      return;
    }
    setPadding(nextPadding);
    restore(view);
  }

  function positionAnchor(hash) {
    const target = document.getElementById(hash.slice(1));
    if (!target || !root.contains(target)) return false;
    const slot = slots.find(({ element }) => element.contains(target));
    const markerOffset = target === end ? cycle : null;
    const targetTop = markerOffset === null
      ? target.getBoundingClientRect().top + readY() - padding - (slot?.offset ?? 0)
      : origin + markerOffset;
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    moveTo(Math.max(0, Math.min(targetTop - margin, origin + cycle - viewport)));
    return true;
  }

  function scrollToSection(destination, focusHeading, fromPurchase = false) {
    const target = root.querySelector(`#home-${destination}`);
    const slot = slots.find(({ element }) => element === target);
    if (!slot) return;
    const heading = focusHeading ? target.querySelector("h1, h2") : null;
    const margin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const naturalTop = origin + slot.start - margin;
    const source = fromPurchase ? slots.find(({ element }) => element.matches(".home-purchase")) : slots[0];
    const previousTurn = destination === "contact" && !fromPurchase ? -cycle : 0;
    const top = padding
      ? padding + source.offset + previousTurn + naturalTop
      : Math.max(0, Math.min(naturalTop, origin + cycle - viewport));

    clearSectionScroll();
    if (motion.matches) {
      moveTo(top - padding);
      heading?.focus({ preventScroll: true });
      return;
    }

    // Keep the native animation in the current physical range. Rebase after it settles.
    sectionScroll = { top, heading, trigger: document.activeElement };
    waitForSectionScroll(500);
    window.scrollTo({ top, behavior: "smooth" });
  }

  function save() {
    return savePosition(key, position);
  }

  const observer = supported ? new ResizeObserver(() => measure()) : null;
  if (observer) {
    observer.observe(root);
    sections.forEach(section => observer.observe(section));
  }
  window.addEventListener("scroll", onScroll, { ...options, passive: true });
  window.addEventListener("resize", () => measure(), options);
  motion.addEventListener("change", () => measure(), options);
  window.addEventListener("pagehide", save, options);
  document.addEventListener("focusout", () => requestAnimationFrame(() => {
    if (!listeners.signal.aborted && !fieldFocused()) {
      measure();
      update();
    }
  }), options);
  window.addEventListener("keydown", event => {
    if (!padding || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey ||
        event.shiftKey || event.target.closest?.("input, textarea, select, [contenteditable]")) return;
    if (event.key !== "Home" && event.key !== "End") return;
    event.preventDefault();
    clearSectionScroll();
    if (event.key === "Home") moveTo(0);
    else positionAnchor("#home-books");
  }, options);

  return {
    scrollToSection,
    rememberView() {
      position = capture(readY());
      return { view: position, saved: save() };
    },
    navigate(hash, restoreHistory, homepageView, purchaseContact) {
      save();
      key = entryKey();
      // This entry stores a logical offset. Native POP restoration uses physical pixels.
      window.history.scrollRestoration = "manual";
      const saved = restoreHistory && key ? readPositions()[key] : null;
      if (purchaseContact && !restoreHistory) {
        scrollToSection("contact", purchaseContact.focusHeading, true);
        return;
      }
      measure(null, true);
      if (saved || homepageView) restore(saved || homepageView);
      else if (hash) positionAnchor(hash);
    },
    dispose() {
      save();
      clearSectionScroll();
      listeners.abort();
      observer?.disconnect();
      cancelAnimationFrame(frame);
      setPadding(0);
      slots.forEach(slot => setOffset(slot, 0));
    },
  };
}

export default function useHomepageScrollLoop(heroRef, lang) {
  const controller = useRef(null);
  const cinematic = useContext(CinematicLinkContext);
  const { key, pathname, search, hash, state } = useLocation();
  const navigate = useNavigate();
  const homepageView = state?.homepageView;
  const purchaseContact = state?.purchaseContact;
  const navigationType = useNavigationType();

  useLayoutEffect(() => {
    const loop = setupLoop(heroRef.current);
    controller.current = loop;
    return () => loop.dispose();
  }, [heroRef]);

  useLayoutEffect(() => {
    controller.current.navigate(hash, navigationType === "POP", homepageView, purchaseContact);
  }, [hash, key, lang, navigationType, homepageView, purchaseContact]);

  function openProfile(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return;
    const snapshot = controller.current?.rememberView();
    if (!snapshot) return;

    const destination = event.currentTarget.pathname;
    const visit = () => navigate(destination, {
      state: {
        profileFrom: pathname + search + hash,
        homepageView: snapshot.view,
        homeLanguage: lang,
        homeIndex: snapshot.saved ? window.history.state?.idx : undefined,
      },
    });
    if (!cinematic?.start(event, visit)) {
      event.preventDefault();
      visit();
    }
  }

  function openPurchaseContact(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey || !controller.current) return;
    event.preventDefault();
    event.currentTarget.focus({ preventScroll: true });
    controller.current.rememberView();
    navigate(event.currentTarget.pathname + event.currentTarget.hash, {
      state: { purchaseContact: { focusHeading: event.detail === 0 } },
    });
  }

  return {
    openProfile,
    openPurchaseContact,
    scrollToSection: (destination, focusHeading) => controller.current?.scrollToSection(destination, focusHeading),
  };
}
