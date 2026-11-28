import { otherProjectsData } from "../data/otherProjectsData";
import GalleryImage from "./GalleryImage";
import { useLocation, useParams } from "react-router-dom";
import { siteContent } from "../content/siteContent";

export default function OtherProjects() {
  const { lang } = useParams();
  const { hash } = useLocation();
  const content = siteContent[lang] || siteContent.en;
  const currentLang = lang || "en";
  return (
    <section id="home-projects">
      <h1 className="section-title">{content.sections.projects}</h1>

      <div className="gallery">
        {otherProjectsData.map((project, index) => (
          <a
            key={project.slug}
            className="gallery-item"
            href={`/${currentLang}/${project.slug}/`}
          >
            <GalleryImage
              className="gallery-cover"
              src={project.image}
              priority={hash === "#home-projects" && index < 4}
            />

            <div className="gallery-title">
              {project.title[currentLang] || project.title.en}
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}