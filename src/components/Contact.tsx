"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  borderRevealX,
  container,
  fadeUp,
  lineReveal,
  premiumEase,
  viewport,
} from "@/lib/animations";

const links = [
  ["Email", "rhcarvalhodev@gmail.com", "mailto:rhcarvalhodev@gmail.com"],
  ["GitHub", "github.com/rhuanlucasdev", "https://github.com/rhuanlucasdev/"],
  [
    "LinkedIn",
    "linkedin.com/in/rhuanlucas",
    "https://linkedin.com/in/rhuanlucas",
  ],
  ["Instagram", "@rhlucasc_", "https://www.instagram.com/rhlucasc_/"],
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

export default function Contact() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id="contact"
      className="relative min-h-svh overflow-hidden bg-[#050505] text-white"
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={container}
    >
      <div className="mx-auto flex min-h-svh w-full max-w-480 flex-col px-7 py-16 md:px-14 md:py-20 lg:px-20">
        <motion.div
          className="h-px w-full origin-left bg-white/16"
          variants={borderRevealX}
        />
        <div className="flex flex-1 flex-col justify-center">
          <motion.p
            className="font-heading text-[11px] uppercase text-white/55"
            variants={fadeUp}
          >
            05. Contact
          </motion.p>
          <h2 className="mt-8 max-w-6xl font-heading text-[clamp(4rem,11vw,14rem)] leading-[0.86]">
            <Line>Let&apos;s build</Line>
            <Line>something intentional.</Line>
          </h2>
          <motion.div
            className="mt-14 grid gap-12 md:grid-cols-[0.36fr_1fr] md:items-end"
            variants={container}
          >
            <motion.p
              className="max-w-[24rem] text-sm leading-relaxed text-white/58"
              variants={fadeUp}
            >
              Available for freelance &amp; full-time opportunities.
              <br />
              Based in Minas Gerais, Brazil.
            </motion.p>
            <motion.div
              className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4"
              variants={container}
            >
              {links.map(([label, value, href]) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noreferrer" : undefined}
                  className="group"
                  variants={fadeUp}
                  whileHover={reduceMotion ? undefined : { y: -4 }}
                  transition={{ duration: 0.35, ease: premiumEase }}
                >
                  <p className="font-heading text-[11px] uppercase text-white/82">
                    {label}
                  </p>
                  <p className="mt-4 break-words text-xs leading-relaxed text-white/48">
                    {value}
                    <span className="ml-3 inline-block transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
                      ↗
                    </span>
                  </p>
                </motion.a>
              ))}
            </motion.div>
          </motion.div>
        </div>
        <motion.div
          className="flex flex-col gap-4 font-body text-[10px] uppercase text-white/34 md:flex-row md:items-center md:justify-between"
          variants={fadeUp}
        >
          <p>© 2026 Rhuan Lucas. All rights reserved.</p>
          <p>Built with Next.js, TypeScript and love for details.</p>
          <a
            href="#home"
            className="transition-colors duration-300 hover:text-white"
          >
            Back to top ↑
          </a>
        </motion.div>
      </div>
    </motion.section>
  );
}
