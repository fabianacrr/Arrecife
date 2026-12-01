import { useEffect, useState, type ReactNode } from "react";
import { ReactLenis } from "lenis/react";

const desktopQuery = "(min-width: 768px) and (prefers-reduced-motion: no-preference)";

export default function SmoothScroll({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(() =>
    typeof window !== "undefined" && window.matchMedia(desktopQuery).matches,
  );

  useEffect(() => {
    const media = window.matchMedia(desktopQuery);
    const update = () => setEnabled(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  if (!enabled) return <>{children}</>;

  return (
    <ReactLenis
      root
      options={{
        duration: 1.1,
        easing: (t: number) => 1 - Math.pow(1 - t, 4),
        smoothWheel: true,
        syncTouch: false,
      }}
    >
      {children}
    </ReactLenis>
  );
}
