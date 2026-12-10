// Only list originals with all three committed WebP derivatives.
const responsiveImages = new Set([
  "/assets/art/abduction.jpg",
  "/assets/art/baby.jpg",
  "/assets/art/comingdowncover.jpg",
  "/assets/art/cookie.jpg",
  "/assets/art/emulsion.jpg",
  "/assets/art/jupiter.jpg",
  "/assets/art/lips.jpg",
  "/assets/art/olivepit.jpg",
  "/assets/art/plant.jpg",
  "/assets/art/thewaterplanet.jpg",
  "/assets/art/walk.jpg",
  "/assets/art/warm.jpg",
  "/assets/exhibitions/disco1.jpg",
  "/assets/exhibitions/disco2.jpg",
  "/assets/exhibitions/disco3.jpg",
  "/assets/exhibitions/disco4.jpg",
  "/assets/exhibitions/disco5.jpg",
  "/assets/exhibitions/disco6.jpg",
  "/assets/otherprojects/broccoli2.jpg",
  "/assets/otherprojects/chocolatebananacheesecake.jpg",
  "/assets/otherprojects/eggsalad.jpg",
  "/assets/otherprojects/firindamucver.jpg",
  "/assets/otherprojects/ispanak.jpg",
  "/assets/otherprojects/kisir.jpg",
  "/assets/otherprojects/mushroomrisotto.jpg",
  "/assets/otherprojects/orangesalmon.jpg",
  "/assets/otherprojects/proteinmuffins.jpg",
  "/assets/otherprojects/proteinpancakes.jpg",
  "/assets/otherprojects/saltychia.jpg",
  "/assets/otherprojects/sweetchia.jpg",
  "/assets/otherprojects/tomatostarter.jpg",
  "/assets/otherprojects/veggiestew.jpg",
  "/assets/pastlives/earlyhuman.jpg",
]);

// The single-column chapter cards reach about 1,040 device pixels at 3×.
const highDensityChapterImages = new Set([
  "/assets/art/thewaterplanet.jpg",
  "/assets/pastlives/earlyhuman.jpg",
]);

export function thumbnailSources(src) {
  if (!responsiveImages.has(src)) return { src };

  const stem = src.slice(0, src.lastIndexOf("."));
  const widths = highDensityChapterImages.has(src) ? [360, 560, 800, 1120] : [360, 560, 800];
  return {
    src: `${stem}-thumb-560.webp`,
    srcSet: widths.map((width) => `${stem}-thumb-${width}.webp ${width}w`).join(", "),
  };
}
