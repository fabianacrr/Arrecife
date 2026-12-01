import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export default function MotionRuntime() {
  const { pathname } = useLocation();

  useEffect(() => {
    const reducedMotion = prefersReducedMotion();
    const desktopMotion = window.matchMedia("(min-width: 768px)").matches;
    const cleanups: Array<() => void> = [];

    document.querySelectorAll<HTMLElement>(".product-card").forEach((card) => {
      card.dataset.reveal = "";
      const siblings = Array.from(card.parentElement?.children ?? []).filter(
        (item) => item.classList.contains("product-card"),
      );
      card.style.transitionDelay = `${Math.min(siblings.indexOf(card), 6) * 70}ms`;
    });

    const splitElements = document.querySelectorAll<HTMLElement>(
      "[data-split-reveal]",
    );
    splitElements.forEach((element) => {
      if (element.dataset.splitReady) return;
      const text = element.textContent?.trim() ?? "";
      element.setAttribute("aria-label", text);
      element.innerHTML = text
        .split(/\s+/)
        .map(
          (word, index) =>
            `<span aria-hidden="true" style="transition-delay:${Math.min(index, 18) * 40}ms">${word}</span>`,
        )
        .join(" ");
      element.dataset.splitReady = "true";
    });

    const revealElements = document.querySelectorAll<HTMLElement>(
      "[data-reveal], [data-split-reveal], .map-highlight-path",
    );

    if (reducedMotion || !("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
    } else {
      document
        .querySelectorAll<HTMLElement>("[data-reveal-group]")
        .forEach((group) => {
          group
            .querySelectorAll<HTMLElement>(":scope > [data-reveal]")
            .forEach((item, index) => {
              item.style.transitionDelay = `${Math.min(index, 6) * 70}ms`;
            });
        });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const element = entry.target as HTMLElement;
            const delay = Number.parseFloat(element.style.transitionDelay) || 0;
            element.classList.add("is-visible");
            window.setTimeout(() => {
              element.style.transitionDelay = "0ms";
            }, delay + 600);
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.15 },
      );
      revealElements.forEach((element) => observer.observe(element));

      const revealAlreadyVisible = () => {
        revealElements.forEach((element) => {
          const rect = element.getBoundingClientRect();
          const isInViewport =
            rect.bottom > 0 && rect.top < window.innerHeight * 0.92;
          if (!isInViewport) return;
          element.classList.add("is-visible");
          observer.unobserve(element);
        });
      };
      const initialRevealFrame = window.requestAnimationFrame(
        revealAlreadyVisible,
      );

      cleanups.push(() => {
        window.cancelAnimationFrame(initialRevealFrame);
        observer.disconnect();
      });
    }

    const heroVase = document.querySelector<HTMLElement>(".hero-vase");
    const processSection = document.querySelector<HTMLElement>(
      "[data-process-progress]",
    );
    let frame = 0;

    const updateScrollEffects = () => {
      frame = 0;
      if (heroVase) {
        const hero = heroVase.parentElement;
        const heroBottom = hero?.getBoundingClientRect().bottom ?? 0;
        if (heroBottom > 0) {
          const speed = desktopMotion ? 0.3 : 0.12;
          const maxOffset = window.innerHeight * (desktopMotion ? 0.16 : 0.06);
          const offset = Math.min(window.scrollY * speed, maxOffset);
          const scale = desktopMotion ? 1.08 : 1.14;
          heroVase.style.transform = `translate3d(0, ${offset}px, 0) scale(${scale})`;
        }
      }

      if (desktopMotion && processSection) {
        const rect = processSection.getBoundingClientRect();
        const start = window.innerHeight * 0.8;
        const distance = window.innerHeight * 0.65 + rect.height;
        const progress = Math.min(
          1,
          Math.max(0, (start - rect.top) / distance),
        );
        processSection.style.setProperty(
          "--process-progress",
          progress.toString(),
        );
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(updateScrollEffects);
    };

    if (
      !reducedMotion &&
      desktopMotion &&
      (heroVase || processSection)
    ) {
      updateScrollEffects();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      cleanups.push(() => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        if (frame) window.cancelAnimationFrame(frame);
      });
    }

    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (!reducedMotion && canHover) {
      document
        .querySelectorAll<HTMLElement>(".product-card")
        .forEach((card) => {
          const onMove = (event: PointerEvent) => {
            const rect = card.getBoundingClientRect();
            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `perspective(800px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) scale(1.015)`;
          };
          const onLeave = () => {
            card.style.transform =
              "perspective(800px) rotateY(0) rotateX(0) scale(1)";
          };
          card.addEventListener("pointermove", onMove);
          card.addEventListener("pointerleave", onLeave);
          cleanups.push(() => {
            card.removeEventListener("pointermove", onMove);
            card.removeEventListener("pointerleave", onLeave);
          });
        });
    }

    return () => cleanups.forEach((cleanup) => cleanup());
  }, [pathname]);

  return null;
}
