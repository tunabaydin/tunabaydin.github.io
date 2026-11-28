import useNearViewport from "../hooks/useNearViewport";

const dimensions = {
  "/assets/art/abductionframevideo.mp4": [1920, 1080],
  "/assets/art/jupitervideo.mp4": [1080, 1920],
  "/assets/art/plantvideo.mp4": [1080, 1920],
  "/assets/art/snowflakeprocess2.mp4": [1080, 1920],
  "/assets/art/warmvideo.mp4": [1920, 1080],
  "/assets/art/waterplanetsome.mp4": [1080, 1350],
  "/assets/otherprojects/aromatherapyvideo.mp4": [1080, 1920],
  "/assets/otherprojects/saltychiaprocess.mp4": [1080, 1920],
  "/assets/pastlives/earlyhumanprocess.mp4": [1440, 1080],
};

export default function DetailVideo({ src, eager = false, controls = true, className }) {
  const [ref, near] = useNearViewport("48px 0px", eager);
  const [width, height] = dimensions[src] || [];

  return (
    <video
      ref={ref}
      className={className}
      src={near ? src : undefined}
      style={width ? { aspectRatio: `auto ${width} / ${height}` } : undefined}
      preload="none"
      autoPlay
      loop
      muted
      playsInline
      controls={controls}
    />
  );
}
