import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function useHvacDemoAnimations() {
  const scopeRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduceMotion) {
        gsap.set(".gsap-reveal, .gsap-card, .gsap-hero-item, .gsap-hero-visual", {
          autoAlpha: 1,
          clearProps: "transform",
        });
        return;
      }

      const heroTimeline = gsap.timeline({
        defaults: { duration: 0.8, ease: "power3.out" },
      });

      heroTimeline
        .from(".gsap-logo", { autoAlpha: 0, y: -16 })
        .from(".gsap-hero-item", { autoAlpha: 0, y: 26, stagger: 0.1 }, "-=0.35")
        .from(".gsap-hero-visual", { autoAlpha: 0, y: 34, scale: 0.98 }, "-=0.45");

      const heroTrigger = scopeRef.current?.querySelector(".demo-hero-bg") ?? scopeRef.current?.querySelector("section");
      const heroPhotos = scopeRef.current?.querySelectorAll(".gsap-hero-photo");

      if (heroTrigger && heroPhotos?.length) {
        gsap.to(".gsap-hero-photo", {
          scale: 1.08,
          yPercent: 4,
          ease: "none",
          scrollTrigger: {
            trigger: heroTrigger,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>(".gsap-reveal").forEach((section) => {
        gsap.from(section, {
          autoAlpha: 0,
          y: 22,
          duration: 0.55,
          ease: "power3.out",
          scrollTrigger: {
            trigger: section,
            start: "top 92%",
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>(".gsap-stagger").forEach((group) => {
        const cards = group.querySelectorAll(".gsap-card");

        gsap.from(cards, {
          autoAlpha: 0,
          y: 18,
          duration: 0.48,
          stagger: 0.08,
          ease: "power2.out",
          scrollTrigger: {
            trigger: group,
            start: "top 92%",
            once: true,
          },
        });
      });

      ScrollTrigger.refresh();
    },
    { scope: scopeRef },
  );

  return scopeRef;
}
