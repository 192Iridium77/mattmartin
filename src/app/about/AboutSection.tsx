import React from "react";
import { LuFingerprint } from "react-icons/lu";

function AboutCopy() {
  return (
    <>
      <p className="mb-4 text-base leading-relaxed text-[#d8d0bf] md:text-lg">
        Matt Martin is a software engineer, technologist, and independent
        builder exploring the intersection of software, AI, design, and human
        creativity.
      </p>
      <p className="mb-4 text-base leading-relaxed text-[#d8d0bf] md:text-lg">
        He has worked across startups and large-scale production environments,
        building software used by real people and solving problems at the
        intersection of engineering and product. His experience includes
        working with teams behind products subsequently acquired by Honeywell
        and Canva.
      </p>
      <p className="mb-4 text-base leading-relaxed text-[#d8d0bf] md:text-lg">
        His work spans software architecture, product development, automation,
        AI-assisted engineering, and creative experimentation. He&apos;s
        particularly interested in how emerging tools and intelligent systems
        can change the way we build software, solve problems, and bring ideas
        to life.
      </p>
      <p className="text-base leading-relaxed text-[#d8d0bf] md:text-lg">
        Beyond professional engineering, Matt builds independent projects that
        explore everything from creative software and game systems to new
        approaches to human-computer interaction. He believes in learning
        through building, questioning established assumptions, and turning
        ambitious ideas into things that actually work.
      </p>
    </>
  );
}

function SealCircle({ className }: { className?: string }) {
  return (
    <div
      aria-hidden
      className={`animate-seal pointer-events-none absolute rounded-full border border-ochre/25 ${className ?? ""}`}
      style={{
        background:
          "radial-gradient(circle, transparent 52%, rgba(201,166,107,0.1) 53%, transparent 72%)",
        boxShadow: "inset 0 0 0 1px rgba(201,166,107,0.15)",
      }}
    />
  );
}

export const AboutSection = () => {
  // Soft elliptical dissolve — transparent well before any rectangular edge
  const dissolve =
    "radial-gradient(ellipse 55% 50% at 50% 48%, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.45) 32%, rgba(0,0,0,0.12) 55%, transparent 74%)";

  return (
    <div id="about" className="site-section relative">
      <div className="relative isolate min-h-[28rem] md:min-h-[32rem]">
        {/* Grid only — clipped so it can't spill; seals stay outside this clip */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute inset-0 md:-inset-32">
            <div
              className="absolute inset-0 opacity-[0.08]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(201,166,107,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,166,107,0.5) 1px, transparent 1px)",
                backgroundSize: "42px 42px",
                WebkitMaskImage: dissolve,
                maskImage: dissolve,
                WebkitMaskRepeat: "no-repeat",
                maskRepeat: "no-repeat",
                WebkitMaskSize: "100% 100%",
                maskSize: "100% 100%",
              }}
            />
          </div>
        </div>

        <SealCircle className="-right-8 top-[12%] hidden h-64 w-64 md:block lg:-right-4 lg:h-80 lg:w-80" />
        <SealCircle className="right-[10%] -bottom-4 hidden h-48 w-48 opacity-70 md:block lg:right-[12%] lg:h-56 lg:w-56" />

        <h2 className="section-rule relative z-10 font-display text-3xl font-semibold text-ochre md:text-4xl">
          <LuFingerprint
            className="h-7 w-7 shrink-0 text-ochre md:h-8 md:w-8"
            aria-hidden
          />
          <span>About</span>
        </h2>
        <div className="prose-measure section-body relative z-10 mr-auto max-w-[42rem] text-left">
          <AboutCopy />
        </div>
      </div>
    </div>
  );
};
