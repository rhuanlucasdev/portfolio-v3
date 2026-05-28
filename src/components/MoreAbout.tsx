"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import type { IconType } from "react-icons";
import {
  SiFramer,
  SiGit,
  SiGreensock,
  SiJavascript,
  SiLaravel,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiSpringboot,
  SiTailwindcss,
  SiTypescript,
  SiVtex,
} from "react-icons/si";
import {
  container,
  fadeUp,
  imageReveal,
  lineReveal,
  viewport,
} from "@/lib/animations";

const philosophy = [
  ["01", "Clarity", "Remove friction until the interface feels inevitable."],
  ["02", "Performance", "Speed is part of the emotional quality of a product."],
  ["03", "Motion", "Movement should guide attention, never compete with it."],
  [
    "04",
    "Refinement",
    "Spacing, contrast and interaction details decide the feeling.",
  ],
];

const stack: { label: string; Icon: IconType }[] = [
  { label: "React", Icon: SiReact },
  { label: "Next.js", Icon: SiNextdotjs },
  { label: "Tailwind CSS", Icon: SiTailwindcss },
  { label: "Spring Boot", Icon: SiSpringboot },
  { label: "PHP", Icon: SiPhp },
  { label: "NestJS", Icon: SiNestjs },
  { label: "Node.js", Icon: SiNodedotjs },
  { label: "Git", Icon: SiGit },
  { label: "TypeScript", Icon: SiTypescript },
  { label: "JavaScript", Icon: SiJavascript },
  { label: "Laravel", Icon: SiLaravel },
  { label: "PostgreSQL", Icon: SiPostgresql },
  { label: "Framer Motion", Icon: SiFramer },
  { label: "GSAP", Icon: SiGreensock },
  { label: "VTEX", Icon: SiVtex },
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

export default function MoreAbout() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "7%"]);

  return (
    <motion.section
      ref={ref}
      id="more-about"
      className="relative min-h-svh overflow-hidden bg-black text-white"
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      variants={container}
    >
      <div className="mx-auto min-h-svh w-full max-w-[1920px] px-7 py-16 md:px-14 md:py-20 lg:px-20">
        <motion.p
          className="font-heading text-[11px] uppercase text-white/52"
          variants={fadeUp}
        >
          02. Manifesto
        </motion.p>

        <div className="mt-10 grid gap-14 md:grid-cols-[0.95fr_1.05fr] md:items-start">
          <div className="md:sticky md:top-20">
            <h2 className="max-w-[56rem] font-heading text-[clamp(3.2rem,7.2vw,9.4rem)] leading-[0.92]">
              <Line>I believe digital experiences</Line>
              <Line>should feel invisible, fast</Line>
              <Line>and emotionally intentional.</Line>
            </h2>
          </div>

          <motion.div className="space-y-12" variants={container}>
            <motion.p
              className="max-w-[35rem] text-base leading-relaxed text-white/62 md:text-lg"
              variants={fadeUp}
            >
              I&apos;m a full-stack engineer with almost 3 years of professional
              experience in web development, building interfaces that combine
              performance, clarity and visual rhythm. My work lives between
              engineering and design, where clean code, thoughtful motion and
              minimal aesthetics shape better digital experiences.
            </motion.p>

            <motion.div
              className="relative h-[58svh] min-h-[440px] overflow-hidden"
              variants={imageReveal}
            >
              <motion.div
                className="absolute inset-[-7%_0]"
                style={reduceMotion ? undefined : { y: imageY }}
              >
                <Image
                  src="/images/moreAbout.png"
                  alt="Rhuan Lucas in an architectural concrete space"
                  fill
                  quality={95}
                  sizes="(min-width: 768px) 52vw, 100vw"
                  className="object-cover object-center grayscale"
                />
              </motion.div>
            </motion.div>

            <motion.div
              className="grid gap-8 sm:grid-cols-2"
              variants={container}
            >
              {philosophy.map(([number, title, text]) => (
                <motion.article key={number} variants={fadeUp}>
                  <p className="font-heading text-[11px] text-white/42">
                    {number}
                  </p>
                  <h3 className="mt-3 font-heading text-xl">{title}</h3>
                  <p className="mt-3 max-w-[18rem] text-sm leading-relaxed text-white/50">
                    {text}
                  </p>
                </motion.article>
              ))}
            </motion.div>
          </motion.div>
          <motion.div
            className="col-span-full relative left-1/2 w-screen -translate-x-1/2 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]"
            variants={fadeUp}
          >
            <motion.ul
              className="flex w-max whitespace-nowrap"
              animate={reduceMotion ? undefined : { x: ["0%", "-50%"] }}
              transition={{
                duration: 30,
                ease: "linear",
                repeat: Infinity,
              }}
            >
              {[...stack, ...stack].map(({ label, Icon }, index) => (
                <li
                  key={`${label}-${index}`}
                  className="mr-10 flex items-center gap-3 font-body text-[10px] uppercase text-white/42"
                  aria-hidden={index >= stack.length}
                >
                  <Icon className="size-5 text-white/64" aria-hidden="true" />
                  <span>{label}</span>
                </li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
}
