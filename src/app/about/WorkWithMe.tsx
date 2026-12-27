import { LuMails } from "react-icons/lu";
import { contractMailto, socialLinks } from "../content/contact";

const capabilities = [
  {
    title: "AI Engineering & Agentic Workflows",
    body: "Multi-agent coding workflows, reusable skills, verification gates, and spec-to-PR pipelines that multiply team velocity.",
  },
  {
    title: "0→1 Product & MVP Builds",
    body: "Founder-speed full-stack delivery from spec and schema to polished UI, auth, billing, and production deploy.",
  },
  {
    title: "AI Product Features & Automation",
    body: "Workflow and automation engines, LLM and generative-AI UX, connectors, and backend integrations.",
  },
  {
    title: "Fractional Tech Lead & Architecture",
    body: "Technical direction, performance profiling, frontend and API modernization, and upleveling engineering teams.",
  },
];

export default function WorkWithMe() {
  return (
    <section id="work" className="site-section scroll-mt-24">
      <h2 className="section-rule font-display text-3xl font-semibold text-ochre md:text-4xl">
        <LuMails
          className="h-7 w-7 shrink-0 text-ochre md:h-8 md:w-8"
          aria-hidden
        />
        <span>Consulting & Contracting</span>
      </h2>

      <div className="section-body">
        <div className="mr-auto max-w-[46rem]">
          <p className="font-display text-2xl font-semibold leading-snug text-parchment md:text-3xl">
            Founder-minded engineering for AI products.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#d8d0bf] md:text-lg">
            I help startups and engineering teams build AI products, ship 0→1
            MVPs, and adopt high-leverage AI engineering workflows. The work
            spans the full stack, from architecture and delivery systems through
            to the product people actually use.
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-2 md:gap-5">
          {capabilities.map((capability) => (
            <article
              key={capability.title}
              className="media-frame border border-ochre/25 bg-steel-deep/40 px-5 py-5 md:px-6 md:py-6"
            >
              <h3 className="font-display text-lg font-semibold text-parchment md:text-xl">
                {capability.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#d8d0bf] md:text-[0.95rem]">
                {capability.body}
              </p>
            </article>
          ))}
        </div>

        <p className="mt-8 text-xs uppercase tracking-[0.16em] text-ochre/80 md:text-sm">
          9+ years · Ex-Leonardo.Ai (Canva), Hireup, Honeywell · Founder of
          selfpsy.com
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href={contractMailto}
            className="bg-crimson px-5 py-3 text-sm font-medium uppercase tracking-wider text-parchment transition hover:bg-crimson-bright"
          >
            Contract inquiry
          </a>
          <a
            href={socialLinks.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-ochre/50 px-5 py-3 text-sm font-medium uppercase tracking-wider text-ochre-soft transition hover:border-ochre hover:text-ochre"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  );
}
