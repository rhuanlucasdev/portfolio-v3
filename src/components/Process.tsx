"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import {
  container,
  fadeUp,
  imageReveal,
  lineReveal,
  viewport,
} from "@/lib/animations";

const steps = [
  [
    "01",
    "Research",
    "Understand the user, the problem and the business goals.",
  ],
  ["02", "Structure", "Plan the experience, information and interaction flow."],
  [
    "03",
    "Build",
    "Write clean, scalable code and bring the interface to life.",
  ],
  ["04", "Refine", "Test, measure and iterate for continuous improvement."],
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

export default function Process() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <motion.section
      ref={ref}
      id="process"
      className="relative min-h-svh overflow-hidden bg-black text-white"
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={container}
    >
      <motion.div className="absolute inset-0" variants={imageReveal}>
        <motion.div
          className="absolute inset-[-8%_0]"
          style={reduceMotion ? undefined : { y: imageY }}
        >
          <Image
            src="/images/NewCloseup.png"
            alt="Closeup of hands working at a keyboard"
            fill
            quality={95}
            sizes="100vw"
            className="object-cover object-center grayscale"
          />
          <div className="absolute inset-0 bg-black/68" />
        </motion.div>
      </motion.div>

      <div className="relative z-10 mx-auto flex min-h-svh w-full max-w-[1920px] flex-col justify-center px-7 py-16 md:px-14 md:py-20 lg:px-20">
        <motion.p
          className="font-heading text-[11px] uppercase text-white/55"
          variants={fadeUp}
        >
          04. Craft
        </motion.p>
        <h2 className="mt-8 max-w-[64rem] font-heading text-[clamp(3.8rem,9vw,12rem)] leading-[0.88]">
          <Line>Every detail</Line>
          <Line>matters.</Line>
        </h2>
        <motion.p
          className="mt-10 max-w-[34rem] text-base leading-relaxed text-white/62"
          variants={fadeUp}
        >
          From structure and typography to motion and performance, I design and
          build interfaces with intention.
        </motion.p>
        <motion.div
          className="mt-14 grid max-w-5xl gap-8 sm:grid-cols-2 lg:grid-cols-4"
          variants={container}
        >
          {steps.map(([number, title, text]) => (
            <motion.article key={number} variants={fadeUp}>
              <p className="font-heading text-[11px] text-white/44">{number}</p>
              <h3 className="mt-4 font-heading text-xl">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/50">
                {text}
              </p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
}
