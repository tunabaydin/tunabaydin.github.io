import { Link, useParams } from "react-router-dom";
import { profileLabels } from "./profileLabels";

export default function ScientistPlaceholder() {
  const { lang } = useParams();
  const text = profileLabels[lang] || profileLabels.en;

  return (
    <main className="page">
      <div className="card">
        <h1>{text.scientist}</h1>
        <p>{text.placeholder}</p>
        <Link to={`/${lang}/welcome/`}>{text.back}</Link>
      </div>
    </main>
  );
}
