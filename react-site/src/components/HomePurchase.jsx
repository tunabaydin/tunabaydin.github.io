import { useLayoutEffect, useRef, useState } from "react";
import { exhibitionsContent } from "../content/exhibitionsContent";

export default function HomePurchase({ lang, onContact }) {
  const text = exhibitionsContent[lang];
  const trigger = useRef(null);
  const section = useRef(null);
  const contactLink = useRef(null);
  const [arrow, setArrow] = useState(null);
  const [linkHovered, setLinkHovered] = useState(false);
  const [linkFocused, setLinkFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [optionsFocused, setOptionsFocused] = useState(false);
  const expanded = hovered || pinned || optionsFocused;

  const showArrow = expanded && (linkHovered || linkFocused);

  useLayoutEffect(() => {
    if (!showArrow) return;
    const purchase = section.current;
    const link = contactLink.current;
    const card = purchase.nextElementSibling?.querySelector(".card");
    const heading = card?.querySelector("h1");
    if (!heading) return;

    function positionArrow() {
      const bounds = purchase.getBoundingClientRect();
      const from = link.getBoundingClientRect();
      const destination = card.getBoundingClientRect();
      if (destination.top <= bounds.bottom) {
        setArrow(null);
        return;
      }

      const x = from.left - bounds.left - 7;
      const y = from.top - bounds.top + from.height / 2;
      const tipX = heading.getBoundingClientRect().left - bounds.left + 12;
      const tipY = destination.top - bounds.top - 8;
      // Follow the outside gutter so the line clears the stacked options on narrow screens.
      setArrow({
        line: `M ${x} ${y} C ${x - 18} ${y + 1}, -7 ${y + 6}, -7 ${y + 25}
          C -10 ${tipY - 31}, -6 ${tipY - 22}, ${tipX - 19} ${tipY - 18}
          Q ${tipX} ${tipY - 16}, ${tipX} ${tipY}`,
        head: `M ${tipX - 5} ${tipY - 7} L ${tipX} ${tipY} L ${tipX + 5} ${tipY - 7}`,
      });
    }

    positionArrow();
    const observer = new ResizeObserver(positionArrow);
    [purchase, link, card].forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [showArrow]);

  function close() {
    setHovered(false);
    setPinned(false);
    setOptionsFocused(false);
    setLinkHovered(false);
    setLinkFocused(false);
  }

  return (
    <section
      ref={section}
      className="card home-purchase"
      aria-labelledby="home-purchase-title"
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") setHovered(true);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType === "mouse") setHovered(false);
      }}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !expanded) return;
        event.stopPropagation();
        trigger.current.focus({ preventScroll: true });
        close();
      }}
    >
      <h2 id="home-purchase-title">
        <button
          ref={trigger}
          type="button"
          className="purchase-trigger"
          aria-expanded={expanded}
          aria-controls="purchase-options"
          onClick={() => expanded ? close() : setPinned(true)}
        >
          {text.buy}
          <span className="purchase-chevron" aria-hidden="true" />
        </button>
      </h2>
      <div
        id="purchase-options"
        className="purchase-reveal"
        inert={!expanded}
        aria-hidden={!expanded}
        onFocus={() => setOptionsFocused(true)}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOptionsFocused(false);
        }}
      >
        <div className="purchase-options-clip">
          <div className="purchase-options">
            <div className="purchase-option">
              <h3>{text.original}</h3>
              <a href="https://utstilt.no/kunstner/tuna-baydin-kunst-trondheim-norge" target="_blank" rel="noopener noreferrer">{text.utstilt}</a>
              <a
                ref={contactLink}
                href={`/${lang}/#home-contact`}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setLinkHovered(true);
                }}
                onPointerLeave={() => setLinkHovered(false)}
                onFocus={(event) => setLinkFocused(event.currentTarget.matches(":focus-visible"))}
                onBlur={() => setLinkFocused(false)}
                onClick={onContact}
              >{text.contact}</a>
            </div>
            <div className="purchase-option">
              <h3>{text.print}</h3>
              <a href="https://www.etsy.com/shop/TunaBaydinArt" target="_blank" rel="noopener noreferrer">{text.etsy}</a>
            </div>
            <div className="purchase-option">
              <h3>{text.inPerson}</h3>
              <a href={`/${lang}/exhibitions/`}>{text.view}</a>
            </div>
          </div>
        </div>
      </div>
      <svg className="purchase-contact-arrow" data-visible={showArrow && Boolean(arrow)} aria-hidden="true" focusable="false">
        <path className="purchase-arrow-line" d={arrow?.line} pathLength="1" />
        <path className="purchase-arrow-head" d={arrow?.head} />
      </svg>
    </section>
  );
}
