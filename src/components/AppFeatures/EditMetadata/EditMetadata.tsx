import React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import EditMetadataDarkImg from "../../../assets/images/edit-metadata-dark.webp";
import EditMetadataLightImg from "../../../assets/images/edit-metadata-light.webp";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const EditMetadata = () => {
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
          x: -40,
          rotateY: 12,
          transformPerspective: 1000,
          duration: 0.7,
          ease: "power3.out",
        })
          .from(
            ".meta-img-light",
            {
              opacity: 0,
              y: 50,
              rotateY: -18,
              rotateX: 10,
              transformPerspective: 1200,
              duration: 0.85,
              ease: "power3.out",
            },
            "-=0.45",
          )
          .from(
            ".meta-img-dark",
            {
              opacity: 0,
              y: 70,
              rotateY: 18,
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

      gsap.to(".meta-img-light", {
        rotateY: x * 14,
        rotateX: -y * 14,
        transformPerspective: 1200,
        duration: 0.4,
        ease: "power2.out",
      });
      gsap.to(".meta-img-dark", {
        rotateY: x * 20,
        rotateX: -y * 20,
        transformPerspective: 1200,
        duration: 0.4,
        ease: "power2.out",
      });
    },
  );

  const handleMouseLeave = contextSafe(() => {
    gsap.to([".meta-img-light", ".meta-img-dark"], {
      rotateY: 0,
      rotateX: 0,
      duration: 0.6,
      ease: "power3.out",
    });
  });

  return (
    <div
      className="relative grid h-[28rem] grid-rows-[1fr_50%] items-center justify-center gap-20 overflow-x-hidden lg:grid-cols-2 lg:grid-rows-none lg:overflow-x-visible 2xl:h-[35rem]"
      ref={containerRef}
    >
      <div className="absolute bottom-0 left-1/2 z-10 h-[16rem] w-[95%] -translate-x-1/2 rounded-3xl bg-foreground-color dark:bg-dark-foreground-color lg:bottom-auto lg:left-auto lg:right-0 lg:top-1/2 lg:h-[22rem] lg:-translate-y-1/2 lg:translate-x-0 lg:rounded-none lg:!rounded-bl-3xl lg:!rounded-tl-3xl" />
      <div className="saying z-10 order-2 mb-8 text-center font-medium lg:order-1 lg:mb-0 lg:-translate-x-8 lg:text-right">
        <p className="mb-4 text-4xl leading-tight lg:text-5xl">
          Edit song <br />
          metadata easily <br /> and efficiently<sup>2</sup>
        </p>
        <p className="dark:text-font-white">
          And fetch audio metadata from <br /> internet quickly.
        </p>
      </div>

      <div
        className="relative order-1 h-full w-full lg:z-20 lg:order-2"
        style={{ perspective: "1200px", transformStyle: "preserve-3d" }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <img
          className="meta-img-light absolute translate-y-4 rounded-lg shadow-[0px_10px_30px_0px_rgba(0,0,0,0.25)] lg:translate-x-16"
          src={EditMetadataLightImg}
          alt="Edit metadata light image"
        />
        <img
          className="meta-img-dark absolute translate-y-24 scale-125 rounded-lg shadow-[0px_0px_30px_0px_rgba(0,0,0,0.25)] sm:scale-150 lg:translate-x-0 lg:translate-y-20 lg:scale-105"
          src={EditMetadataDarkImg}
          alt="Edit metadata dark image"
        />
      </div>
    </div>
  );
};

export default EditMetadata;
