import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import AppInterfaceLeftImg from "../../../assets/images/app-interface-left.webp";
import AppInterfaceCenterImg from "../../../assets/images/app-interface-center.webp";
import AppInterfaceRightImg from "../../../assets/images/app-interface-right.webp";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const AppInterface = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);

  useGSAP(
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
          y: 30,
          rotateX: 20,
          transformPerspective: 1000,
          duration: 0.7,
          ease: "power3.out",
        })
          .from(
            ".ui-center",
            {
              opacity: 0,
              y: 60,
              scale: 0.85,
              rotateX: 15,
              transformPerspective: 1200,
              duration: 0.8,
              ease: "power3.out",
            },
            "-=0.4",
          )
          .from(
            ".ui-left",
            {
              opacity: 0,
              x: 50,
              rotateY: 22,
              transformPerspective: 1200,
              duration: 0.8,
              ease: "power3.out",
            },
            "-=0.6",
          )
          .from(
            ".ui-right",
            {
              opacity: 0,
              x: -50,
              rotateY: -22,
              transformPerspective: 1200,
              duration: 0.8,
              ease: "power3.out",
            },
            "-=0.8",
          );
      });
    },
    { scope: containerRef },
  );

  return (
    <div
      className="mx-auto grid h-[15rem] w-[95%] max-w-[120rem] grid-rows-[1fr_clamp(4rem,60%,12rem)] rounded-3xl bg-foreground-color shadow-[0px_-19px_36px_-22px_rgba(0,0,0,0.5)_inset] dark:bg-dark-foreground-color sm:h-[18rem] md:grid-rows-[1fr_clamp(10rem,70%,16rem)] lg:h-[25rem]"
      ref={containerRef}
    >
      <div className="flex items-center justify-center">
        <p className="saying text-center text-4xl font-medium [text-wrap:balance] lg:text-5xl">
          With an inspiring user interface
        </p>
      </div>
      <div
        className="relative flex items-center justify-center overflow-hidden"
        style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
      >
        <img
          src={AppInterfaceLeftImg}
          className="ui-left absolute top-0 -translate-x-8 translate-y-6 scale-[0.75] rounded-xl shadow-[0px_0px_30px_0px_rgba(0,0,0,0.25)] sm:-translate-y-4 md:-translate-x-20 lg:-translate-x-28"
          alt="App interface left image"
        />
        <img
          src={AppInterfaceCenterImg}
          className="ui-center absolute top-0 z-10 -translate-y-2 scale-[0.75] rounded-xl shadow-[0px_15px_30px_0px_rgba(0,0,0,0.25)] sm:-translate-y-8 md:-translate-y-12 lg:-translate-y-16"
          alt="App interface center image"
        />
        <img
          src={AppInterfaceRightImg}
          className="ui-right absolute top-0 translate-x-8 translate-y-8 scale-[0.75] rounded-xl shadow-[0px_0px_30px_0px_rgba(0,0,0,0.25)] sm:translate-y-0 md:translate-x-20 lg:translate-x-28"
          alt="App interface right image"
        />
      </div>
    </div>
  );
};

export default AppInterface;
