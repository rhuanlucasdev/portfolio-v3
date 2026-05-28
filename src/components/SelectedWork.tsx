"use client";

import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  container,
  fadeUp,
  imageReveal,
  premiumEase,
  viewport,
} from "@/lib/animations";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    title: "Finly",
    category: "Finance Dashboard",
    stack: "Next.js, TypeScript, Tailwind CSS, Laravel",
    description:
      "A personal finance dashboard for income, expenses, goals and investments, shaped around clear data structure and full-stack product thinking.",
    image: "/images/finly.png",
    href: "https://github.com/rhuanlucasdev/finly",
  },
  {
    number: "02",
    title: "Portfolio V3",
    category: "Personal Portfolio",
    stack: "Next.js, TypeScript, Tailwind CSS, Framer Motion, GSAP",
    description:
      "A black-and-white editorial portfolio built around cinematic photography, restrained scrollytelling and premium motion design.",
    image: "/images/portfolio.png",
    href: "https://github.com/rhuanlucasdev/portfolio-v3",
  },
  {
    number: "03",
    title: "Velour",
    category: "Creator SaaS",
    stack: "React, TypeScript, Tailwind CSS, Stripe",
    description:
      "An idea capture and hook generation tool for creators, focused on organizing content inspiration and turning it into publish-ready writing.",
    image: "/images/velour.png",
    href: "https://github.com/rhuanlucasdev/velour",
  },
];

export default function SelectedWork() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion || !sectionRef.current || !pinRef.current) return;

    const media = gsap.matchMedia();
    media.add("(min-width: 768px)", () => {
      const pin = ScrollTrigger.create({
        trigger: sectionRef.current,
        pin: pinRef.current,
        start: "top top",
        end: "+=220%",
        scrub: 0.8,
        anticipatePin: 1,
        onUpdate: (self) => {
          setActiveIndex(
            Math.min(
              projects.length - 1,
              Math.floor(self.progress * projects.length),
            ),
          );
        },
      });

      const imageTween = imageRef.current
        ? gsap.to(imageRef.current, {
            yPercent: 5,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "+=220%",
              scrub: true,
            },
          })
        : undefined;

      return () => {
        pin.kill();
        imageTween?.kill();
      };
    });

    return () => media.revert();
  }, [reduceMotion]);

  return (
    <motion.section
      ref={sectionRef}
      id="work"
      className="relative min-h-svh bg-[#050505] text-white"
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={container}
    >
      <div
        ref={pinRef}
        className="mx-auto grid min-h-svh w-full max-w-[1920px] px-7 py-16 md:grid-cols-[0.92fr_1.08fr] md:px-14 md:py-20 lg:px-20"
      >
        <motion.div
          className="flex flex-col justify-center md:pr-[7vw]"
          variants={container}
        >
          <motion.p
            className="font-body text-[11px] uppercase text-white/52"
            variants={fadeUp}
          >
            03. Selected Work
          </motion.p>
          <motion.div
            className="mt-12 space-y-10 md:space-y-12"
            variants={container}
          >
            {projects.map((project, index) => {
              const active = reduceMotion || activeIndex === index;
              return (
                <motion.article
                  key={project.number}
                  variants={fadeUp}
                  onMouseEnter={() => setActiveIndex(index)}
                >
                  <motion.div
                    animate={{ opacity: active ? 1 : 0.38 }}
                    transition={{ duration: 0.5, ease: premiumEase }}
                  >
                    <p className="font-body text-[11px] text-white/42">
                      {project.number}
                    </p>
                    <div className="mt-3 flex items-start justify-between gap-6">
                      <motion.h3
                        className="font-heading text-[clamp(2.5rem,5vw,6.8rem)] leading-[0.9]"
                        whileHover={reduceMotion ? undefined : { x: 8 }}
                        transition={{ duration: 0.4, ease: premiumEase }}
                      >
                        {project.title}
                      </motion.h3>
                      <motion.a
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-2 whitespace-nowrap font-body text-[10px] uppercase text-white/60"
                        whileHover={reduceMotion ? undefined : { x: 4, y: -4 }}
                        transition={{ duration: 0.35, ease: premiumEase }}
                      >
                        View Code ↗
                      </motion.a>
                    </div>
                    <p className="mt-3 font-body text-[10px] uppercase leading-relaxed text-white/38">
                      {project.category} / {project.stack}
                    </p>
                    <p className="mt-4 max-w-136 text-sm leading-relaxed text-white/54">
                      {project.description}
                    </p>
                  </motion.div>
                </motion.article>
              );
            })}
          </motion.div>
        </motion.div>

        <motion.div
          className="relative mt-14 min-h-[52svh] overflow-hidden md:mt-0"
          variants={imageReveal}
        >
          <div ref={imageRef} className="absolute inset-[-5%_0]">
            {projects.map((project, index) => (
              <motion.div
                key={project.title}
                className="absolute inset-0"
                animate={{
                  opacity: activeIndex === index || reduceMotion ? 1 : 0,
                  scale: activeIndex === index ? 1 : 1.025,
                }}
                transition={{ duration: 0.7, ease: premiumEase }}
              >
                <Image
                  src={project.image}
                  alt={`${project.title} visual preview`}
                  fill
                  quality={95}
                  sizes="(min-width: 768px) 54vw, 100vw"
                  className="object-cover object-center grayscale"
                />
                <div className="absolute inset-0 bg-black/24" />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
