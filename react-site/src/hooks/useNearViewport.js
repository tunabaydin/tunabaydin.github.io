import { useEffect, useRef, useState } from "react";

export default function useNearViewport(rootMargin, eager = false) {
  const ref = useRef(null);
  const [entered, setEntered] = useState(() => !window.IntersectionObserver);

  useEffect(() => {
    if (eager || entered) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      setEntered(true);
    }, { rootMargin });

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [eager, entered, rootMargin]);

  return [ref, eager || entered];
}
