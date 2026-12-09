import { useRef, useState } from "react";
import { exhibitionsContent } from "../content/exhibitionsContent";

export default function HomePurchase({ lang }) {
  const text = exhibitionsContent[lang];
  const trigger = useRef(null);
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [optionsFocused, setOptionsFocused] = useState(false);
  const expanded = hovered || pinned || optionsFocused;

  function close() {
    setHovered(false);
    setPinned(false);
    setOptionsFocused(false);
  }

  return (
    <section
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
              <a href={`/${lang}/#home-contact`}>{text.contact}</a>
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
    </section>
  );
}
