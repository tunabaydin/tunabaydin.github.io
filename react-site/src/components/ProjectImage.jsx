import SiteImage from "./SiteImage";
import AiDisclosureBadge from "./AiDisclosureBadge";

export default function ProjectImage({
  src,
  alt,
  className,
  lazy,
  aiGenerated,
  hasEmbeddedAiStamp,
  disclosureHref,
}) {
  const image = <SiteImage className={className} src={src} alt={alt} lazy={lazy} />;

  if (!aiGenerated || hasEmbeddedAiStamp || !disclosureHref) return image;

  return (
    <div className="project-image-disclosure">
      {image}
      <AiDisclosureBadge className="image-ai-disclosure" href={disclosureHref} />
    </div>
  );
}
