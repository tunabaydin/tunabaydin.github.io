import { exhibitionsContent } from "../content/exhibitionsContent";

export default function HomePurchase({ lang }) {
  const text = exhibitionsContent[lang];
  return (
    <section className="card home-purchase" aria-labelledby="home-purchase-title">
      <h2 id="home-purchase-title">{text.buy}</h2>
      <div className="purchase-options">
        <div>
          <h3>{text.original}</h3>
          <a href="https://utstilt.no/kunstner/tuna-baydin-kunst-trondheim-norge" target="_blank" rel="noopener noreferrer">{text.utstilt}</a>
          <a href={`/${lang}/#home-contact`}>{text.contact}</a>
        </div>
        <div>
          <h3>{text.print}</h3>
          <a href="https://www.etsy.com/shop/TunaBaydinArt" target="_blank" rel="noopener noreferrer">{text.etsy}</a>
        </div>
        <div>
          <h3>{text.inPerson}</h3>
          <a href={`/${lang}/exhibitions/`}>{text.view}</a>
        </div>
      </div>
    </section>
  );
}
