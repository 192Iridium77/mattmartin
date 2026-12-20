import React from "react";
import Link from "next/link";

export const Hero = () => {
  return (
    <section
      id="contacts"
      className="relative isolate h-[100dvh] overflow-hidden bg-steel-deep"
    >
      <div
        aria-hidden
        className="animate-seal pointer-events-none absolute -left-10 top-20 h-80 w-80 rounded-full border border-ochre/25 md:left-[8%] md:top-24 md:h-[32rem] md:w-[32rem]"
        style={{
          background:
            "radial-gradient(circle, transparent 52%, rgba(201,166,107,0.1) 53%, transparent 72%)",
          boxShadow: "inset 0 0 0 1px rgba(201,166,107,0.15)",
        }}
      />

      <div className="absolute inset-0 animate-art-settle">
        <img
          src="/images/hero-portrait.png"
          alt=""
          className="absolute bottom-0 right-0 origin-bottom-right scale-[1.3] object-contain object-bottom object-right opacity-70 lg:scale-100 lg:-right-[200px] 2xl:right-0 2xl:scale-[1.3]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-steel-deep/90 via-steel-deep/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-steel-deep/30" />
      </div>

      <div className="relative z-10 flex h-full flex-col justify-start px-6 pb-16 pt-28 md:justify-center md:px-12 md:pb-24 lg:px-20">
        <div className="animate-hero-rise max-w-xl">
          <p className="mb-4 font-display text-sm uppercase tracking-[0.35em] text-ochre md:text-base">
            Portfolio
          </p>
          <h1 className="font-display text-5xl font-semibold leading-[0.95] text-parchment md:text-7xl lg:text-8xl">
            Matt
            <br />
            Martin
          </h1>
          <p className="mt-6 max-w-md text-base font-light leading-relaxed text-parchment/80 md:text-lg">
            Build things that make us more human.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/blog/recursive-human-improvement"
              className="bg-crimson px-5 py-3 text-sm font-medium uppercase tracking-wider text-parchment transition hover:bg-crimson-bright"
            >
              Read RHI
            </Link>
            <Link
              href="#apps"
              className="border border-ochre/50 px-5 py-3 text-sm font-medium uppercase tracking-wider text-ochre-soft transition hover:border-ochre hover:text-ochre"
            >
              View work
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
