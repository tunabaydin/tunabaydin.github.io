import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { siteContent } from "../content/siteContent";

const placeholder = {
  en: "This page is under development.",
  tr: "Bu sayfa hazırlanıyor.",
  no: "Denne siden er under utvikling.",
};

export default function AboutWebsitePlaceholder() {
  const { lang } = useParams();

  return (
    <>
      <Navbar />
      <main className="page">
        <div className="card">
          <h1>{siteContent[lang].nav.aboutWebsite}</h1>
          <p>{placeholder[lang]}</p>
        </div>
      </main>
    </>
  );
}
