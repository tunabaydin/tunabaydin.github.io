import { CinematicLinkContext } from "../components/cinematicLinkContext";
import { useContext } from "react";
import SiteImage from "../components/SiteImage";
import DetailVideo from "../components/DetailVideo";

import Navbar from "../components/Navbar";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { artData } from "../data/artData";
import { siteContent } from "../content/siteContent";
import Footer from "../components/Footer";

export default function PastLives() {
  const cinematic = useContext(CinematicLinkContext);
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();
  const { lang } = useParams();
  const currentLang = lang || "en";
  const content = siteContent[currentLang] || siteContent.en;
  const pastLives = content.pastLives || siteContent.en.pastLives;

  const [searchParams] = useSearchParams();
  const from = searchParams.get("from");
  const previousArtwork = artData.find((item) => item.slug === from);

  const labels = {
  en: {
    back: "Back to artwork",
    home: "Back to home page",
    chapters: "Back to chapters",
    progress: "Work in progress",
    completed: "Completed",
  },
  tr: {
    back: "Sanat eserine geri dön",
    home: "Ana sayfaya geri dön",
    chapters: "Bölümlere geri dön",
    progress: "Yapım aşamasında",
    completed: "Tamamlandı",
  },
  no: {
    back: "Tilbake til kunstverket",
    home: "Tilbake til forsiden",
    chapters: "Tilbake til kapitlene",
    progress: "Under arbeid",
    completed: "Fullført",
  },
};

  const label = labels[currentLang] || labels.en;

  const chapters = [
    {
      id: "earlyhuman",
      number: 1,
      title: `${currentLang === "tr" ? "Bölüm" : currentLang === "no" ? "Kapittel" : "Chapter"} 1: Early Human`,
      image: "/assets/pastlives/earlyhuman.jpg",
      video: "/assets/pastlives/earlyhumanprocess.mp4",
      status: label.progress,
      paragraphs: [
        pastLives.chapter1Text1,
        pastLives.chapter1Text2,
        pastLives.chapter1Text3,
      ],
    },
    {
      id: "thewaterplanet",
      number: 2,
      title: `${currentLang === "tr" ? "Bölüm" : currentLang === "no" ? "Kapittel" : "Chapter"} 2: The Water Planet`,
      image: "/assets/art/thewaterplanet.jpg",
      status: label.completed,
      artworkSlug: "thewaterplanet",
    },
    {
      id: "energybeing",
      number: 3,
      title: `${currentLang === "tr" ? "Bölüm" : currentLang === "no" ? "Kapittel" : "Chapter"} 3: The Energy Being`,
      status: label.progress,
      paragraphs: [
        pastLives.chapter3Text1,
        pastLives.chapter3Text2,
        pastLives.chapter3Text3,
      ],
      quoteIndex: 1,
    },
  ];

  const selectedChapter = chapters.find(
    (chapter) => chapter.id === searchParams.get("chapter")
  );

  const selectChapter = (chapter) => {
    if (chapter?.artworkSlug) {
      const href = `/${currentLang}/${chapter.artworkSlug}/?from=pastlives`;
      if (!cinematic?.begin(href)) window.location.assign(href);
      return;
    }
    const next = new URLSearchParams(searchParams);
    if (chapter) next.set("chapter", chapter.id);
    else next.delete("chapter");
    const search = next.size ? `?${next}` : "";
    if (!cinematic?.begin(pathname + search + hash)) {
      navigate({ pathname, search, hash });
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  };


if (selectedChapter && !selectedChapter.artworkSlug) {
  const chapterLabel = {
    en: "Chapter",
    tr: "Bölüm",
    no: "Kapittel",
  };

  const chapterTitle = selectedChapter.title
    .replace(/^[^:]+:\s*/, "");

  const overviewParams = new URLSearchParams(searchParams);
  overviewParams.delete("chapter");
  const overviewSearch = overviewParams.toString();
  const overviewUrl = `/${currentLang}/pastlives/${overviewSearch ? `?${overviewSearch}` : ""}`;

  return (
    <>
      <Navbar />

      <div
        className="bg-image"
        style={{
          backgroundImage: "url('/assets/pastlives/cave.webp')",
        }}
      />

      <section className="page chapter-detail">
        <div className="page-back">
          <div className="back-card">
            <a href={overviewUrl}>
              ← {label.chapters}
            </a>
          </div>
        </div>

        <div className="art-card">
          <h1>{chapterTitle}</h1>

          <p>
            <a href={overviewUrl}>
              Past Lives · {chapterLabel[currentLang] || chapterLabel.en}{" "}
              {selectedChapter.number}
            </a>
          </p>

          <div className="art-meta">
            <strong>{content.detail.status}:</strong>{" "}
            {selectedChapter.status}
          </div>

          <div className="art-layout">
            {selectedChapter.video && (
              <div className="art-media-column">
                <DetailVideo
                  className="art-video"
                  src={selectedChapter.video}
                  eager
                />
              </div>
            )}

            <div className="art-description">
              {selectedChapter.paragraphs?.map((paragraph, index) => (
                <p key={index}>
                  {index === selectedChapter.quoteIndex ? (
                    <em>{paragraph}</em>
                  ) : (
                    paragraph
                  )}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}


  return (
    <>
      <Navbar />

      <div
        className="bg-image"
        style={{
          backgroundImage: "url('/assets/pastlives/cave.webp')",
        }}
      />

      <section className="page past-lives-project">
        {!selectedChapter && (
  <div className="page-back">
    <div className="back-card">
      <a
        href={
          previousArtwork
            ? `/${currentLang}/${previousArtwork.slug}/`
            : `/${currentLang}/`
        }
      >
        ← {previousArtwork ? label.back : label.home}
      </a>
    </div>
  </div>
)}

        <div className="card">
          <h1>
            {pastLives.title}
            {currentLang === "tr" && " (Geçmiş Hayatlar)"}
          </h1>

          {!selectedChapter ? (
            <>
              <p>{pastLives.intro}</p>

              <h2>{pastLives.purposeTitle}</h2>
              <p>{pastLives.purposeText}</p>

              <h2>{pastLives.conceptTitle}</h2>

              <div className="concept-text">
                <p>{pastLives.conceptText1}</p>
                <p>{pastLives.conceptText2}</p>
                <p>{pastLives.conceptText3}</p>
                <p className="concept-question">{pastLives.conceptQuestion}</p>
              </div>

              <h2>{pastLives.chaptersTitle}</h2>

<p className="chapter-list-intro">
  {pastLives.chaptersIntro}
</p>

              <div className="recipe-grid">
                {chapters.map((chapter) => (
                  <button
                    key={chapter.id}
                    type="button"
                    className="recipe-grid-card"
                    onClick={() => selectChapter(chapter)}
                  >
                    {chapter.image ? (
                      <SiteImage
                        src={chapter.image}
                        thumbnailSizes="auto, (max-width: 520px) 90vw, (max-width: 800px) 45vw, 350px"
                        alt={chapter.title}
                        lazy
                      />
                    ) : chapter.video ? (
                      <DetailVideo
                        src={chapter.video}
                        className="chapter-preview"
                        controls={false}
                      />
                    ) : (
                      <div className="chapter-preview chapter-preview-placeholder">
                        {chapter.status}
                      </div>
                    )}

                    <div className="recipe-grid-card-content">
                      <h3>{chapter.title}</h3>
                      <p>{chapter.status}</p>
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <>
              <div className="recipe-back">
                <button type="button" onClick={() => selectChapter()}>
                  ← {label.chapters}
                </button>
              </div>

              <h2>{selectedChapter.title}</h2>

              {selectedChapter.video && (
                <DetailVideo
                  className="chapter-video"
                  src={selectedChapter.video}
                />
              )}

              {selectedChapter.paragraphs?.map((paragraph, index) => (
                <p
                  key={index}
                  className={
                    index === selectedChapter.quoteIndex
                      ? "chapter-quote"
                      : undefined
                  }
                >
                  {paragraph}
                </p>
              ))}
            </>
          )}
        </div>
      </section>

      <Footer />
    </>
  );
}
