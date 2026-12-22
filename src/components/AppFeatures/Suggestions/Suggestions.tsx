import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import SuggestionsDarkImg from "../../../assets/images/suggestions-dark.webp";
import SuggestionsLightImg from "../../../assets/images/suggestions-light.webp";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Suggestions = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);

  const { contextSafe } = useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        });

        tl.from(".saying", {
          opacity: 0,
          x: 40,
          rotateY: -12,
          transformPerspective: 1000,
          duration: 0.7,
          ease: "power3.out",
        })
          .from(
            ".sugg-img-light",
            {
              opacity: 0,
              y: 50,
              rotateY: 18,
              rotateX: 10,
              transformPerspective: 1200,
              duration: 0.85,
              ease: "power3.out",
            },
            "-=0.45",
          )
          .from(
            ".sugg-img-dark",
            {
              opacity: 0,
              y: 70,
              rotateY: -18,
              rotateX: -10,
              transformPerspective: 1200,
              duration: 0.85,
              ease: "power3.out",
            },
            "-=0.7",
          );
      });
    },
    { scope: containerRef },
  );

  const handleMouseMove = contextSafe(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;

      gsap.to(".sugg-img-light", {
        rotateY: x * 14,
        rotateX: -y * 14,
        transformPerspective: 1200,
        duration: 0.4,
        ease: "power2.out",
      });
      gsap.to(".sugg-img-dark", {
        rotateY: x * 20,
        rotateX: -y * 20,
        transformPerspective: 1200,
        duration: 0.4,
        ease: "power2.out",
      });
    },
  );

  const handleMouseLeave = contextSafe(() => {
    gsap.to([".sugg-img-light", ".sugg-img-dark"], {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: "power3.out",
    });
  });

  return (
    <div
      className="relative grid h-[28rem] grid-rows-[50%_1fr] items-center overflow-x-hidden lg:grid-cols-2 lg:grid-rows-none lg:gap-20 lg:overflow-x-visible 2xl:h-[35rem]"
      ref={containerRef}
    >
      <div className="absolute bottom-0 left-1/2 z-10 h-[16rem] w-[95%] -translate-x-1/2 rounded-3xl bg-foreground-color dark:bg-dark-foreground-color lg:bottom-auto lg:left-auto lg:top-1/2 lg:h-[22rem] lg:-translate-x-0 lg:-translate-y-1/2 lg:rounded-none lg:!rounded-br-3xl lg:!rounded-tr-3xl" />

      <div
        className="relative order-1 h-full w-full lg:z-20"
        style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <img
          className="sugg-img-light absolute hidden rounded-lg shadow-[0px_10px_30px_0px_rgba(0,0,0,0.25)] lg:block lg:translate-x-0 lg:translate-y-4"
          src={SuggestionsLightImg}
          alt="Suggestions light image"
        />
        <img
          className="sugg-img-dark absolute translate-y-4 scale-[0.85] rounded-lg shadow-[0px_0px_30px_0px_rgba(0,0,0,0.25)] lg:translate-x-4 lg:translate-y-20 lg:scale-[1.075]"
          src={SuggestionsDarkImg}
          alt="Suggestions dark image"
        />
      </div>

      <div className="saying z-10 order-2 mb-8 text-center font-medium lg:mb-0 lg:translate-x-8 lg:text-left">
        <p className="mb-4 text-4xl leading-tight lg:text-5xl">
          Suggestions <br /> to edit your <br /> library
        </p>
        <p className="dark:text-font-white">
          Suggestions help you automate tedious <br /> tasks when editing tags.
        </p>
      </div>
    </div>
  );
};

export default Suggestions;
