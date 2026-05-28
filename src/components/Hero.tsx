"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { type MouseEvent, useRef } from "react";
import {
  container,
  fadeUp,
  lineReveal,
  premiumEase,
  slowScale,
} from "@/lib/animations";

function Line({ children }: { children: React.ReactNode }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span className="block" variants={lineReveal}>
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "12%"]);
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  function handleExploreWork(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault();
    document.getElementById("work")?.scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "start",
    });
  }

  return (
    <motion.section
      ref={ref}
      id="home"
      className="relative min-h-svh overflow-hidden bg-black text-white"
      initial="hidden"
      animate="show"
      variants={container}
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        variants={slowScale}
        style={reduceMotion ? undefined : { y: imageY }}
      >
        <Image
          src="/images/newHero.png"
          alt="Rhuan Lucas working in front of a monitor with code"
          fill
          priority
          quality={100}
          sizes="100vw"
          className="object-cover object-[38%_center] grayscale md:object-center"
        />
        <div className="absolute inset-0 bg-black/38" />
        <div className="absolute inset-0 bg-linear-to-r from-black via-black/30 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-56 bg-linear-to-t from-black/80 to-transparent" />
      </motion.div>

      <motion.div
        className="relative z-10 flex min-h-svh flex-col px-7 py-8 md:px-14 md:py-10 lg:px-20"
        style={reduceMotion ? undefined : { opacity }}
      >
        <motion.div
          className="flex items-start justify-between font-body"
          variants={fadeUp}
        >
          <Link
            href="#home"
            className="text-3xl font-medium italic leading-none"
          >
            RL.
          </Link>
          <p className="hidden text-[10px]  uppercase text-white/48 md:block">
            Minas Gerais - Brazil / Available for selected projects
          </p>
        </motion.div>

        <motion.div
          className="mt-auto pb-[10svh] md:pb-[12svh]"
          variants={container}
          style={reduceMotion ? undefined : { y: copyY }}
        >
          <motion.p
            className="mb-6 font-heading text-[11px] uppercase leading-none text-white/70"
            variants={fadeUp}
          >
            FullStack Engineer
          </motion.p>
          <h1 className="font-heading text-[clamp(5rem,22vw,8rem)] uppercase leading-[0.82] md:text-[clamp(8rem,12.6vw,15rem)]">
            <Line>Rhuan</Line>
            <Line>Lucas</Line>
          </h1>
          <motion.div
            className="mt-8 grid gap-8 md:grid-cols-[22rem_auto] md:items-end"
            variants={container}
          >
            <motion.p
              className="max-w-[22rem] text-sm leading-relaxed text-white/68"
              variants={fadeUp}
            >
              Building fast, minimal and immersive digital experiences for
              modern brands.
            </motion.p>
            <motion.div variants={fadeUp}>
              <a
                href="#work"
                onClick={handleExploreWork}
                className="group inline-flex items-center gap-4 font-heading text-[11px] uppercase leading-none transition-colors duration-300 hover:text-white/58"
              >
                Explore Work
                <motion.span
                  transition={{ duration: 0.35, ease: premiumEase }}
                  whileHover={reduceMotion ? undefined : { x: 4, y: -4 }}
                >
                  ↗
                </motion.span>
              </a>
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.section>
  );
}
