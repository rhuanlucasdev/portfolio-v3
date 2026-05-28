"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { borderRevealX, container, fadeUp, imageReveal, lineReveal, viewport } from "@/lib/animations";

const principles = [
  ["01", "Performance", "Fast experiences built with intention."],
  ["02", "Experience", "Interfaces designed to feel intuitive and alive."],
  ["03", "Craft", "Crafted with precision in every detail."],
];

function Line({ children }: { children: React.ReactNode }) {
  return (
    <span className="block overflow-hidden pb-[0.08em]">
      <motion.span className="block" variants={lineReveal}>
        {children}
      </motion.span>
    </span>
  );
}

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-5%", "6%"]);

  return (
    <motion.section
      ref={ref}
      id="about"
      className="relative min-h-svh overflow-hidden bg-[#ECE8E1] text-black"
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={container}
    >
      <div className="mx-auto grid min-h-svh w-full max-w-[1920px] px-7 py-16 md:grid-cols-[1fr_0.9fr] md:px-14 md:py-20 lg:px-20">
        <motion.div className="flex flex-col justify-center" variants={container}>
          <motion.p className="font-heading text-[11px] uppercase text-black/52" variants={fadeUp}>
            01. About
          </motion.p>
          <h2 className="mt-8 max-w-[58rem] font-heading text-[clamp(3.3rem,7.8vw,10rem)] leading-[0.92]">
            <Line>I craft digital</Line>
            <Line>experiences that</Line>
            <Line>connect, perform</Line>
            <Line>and inspire.</Line>
          </h2>
          <motion.div className="mt-9 h-px w-16 origin-left bg-black/28" variants={borderRevealX} />
          <motion.div className="mt-10 grid gap-10 md:grid-cols-[0.7fr_1fr]" variants={container}>
            <motion.div variants={fadeUp}>
              <p className="max-w-[25rem] text-sm leading-relaxed text-black/62">
                FullStack Engineer with almost 3 years of professional
                experience in web development, focused on performance,
                accessibility and clean code.
              </p>
              <Link href="#more-about" className="group mt-8 inline-flex items-center gap-4 font-heading text-[11px] uppercase">
                More about me
                <span className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">↗</span>
              </Link>
            </motion.div>
            <motion.div className="grid gap-6 sm:grid-cols-3 md:gap-8" variants={container}>
              {principles.map(([number, title, text]) => (
                <motion.article key={number} className="relative" variants={fadeUp}>
                  <span className="absolute -left-2 -top-7 font-heading text-7xl leading-none text-black/[0.04]">{number}</span>
                  <p className="relative font-heading text-[11px] text-black/45">{number}</p>
                  <h3 className="relative mt-8 font-heading text-lg">{title}</h3>
                  <p className="relative mt-3 text-xs leading-relaxed text-black/58">{text}</p>
                </motion.article>
              ))}
            </motion.div>
          </motion.div>
        </motion.div>

        <motion.div className="relative mt-14 min-h-[48svh] overflow-hidden md:mt-0 md:min-h-0" variants={imageReveal}>
          <motion.div className="absolute inset-[-6%_0]" style={reduceMotion ? undefined : { y: imageY }}>
            <Image
              src="/images/about.png"
              alt="Portrait of Rhuan Lucas"
              fill
              quality={95}
              sizes="(min-width: 768px) 45vw, 100vw"
              className="object-cover object-center grayscale"
            />
          </motion.div>
        </motion.div>
      </div>
    </motion.section>
  );
}
