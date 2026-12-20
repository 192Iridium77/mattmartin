import React from "react";
import Image from "next/image";
import BlogPost from "../components/BlogPost";
import BlogSection from "../components/BlogSection";
import type { Metadata } from "next";
import { recursiveHumanImprovement } from "../content/recursive-human-improvement";

const title = recursiveHumanImprovement.title;
const description = recursiveHumanImprovement.metaDescription;
const path = `/blog/${recursiveHumanImprovement.slug}`;
const ogImage = {
  url: recursiveHumanImprovement.ogImage,
  width: 1200,
  height: 630,
  alt: recursiveHumanImprovement.imageAlt,
};

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "Recursive Human Improvement",
    "RHI",
    "human enhancement",
    "AI boundaries",
    "human-first technology",
    "Matt Martin",
  ],
  authors: [{ name: "Matthew Martin", url: "https://www.mattmartin.au" }],
  alternates: {
    canonical: path,
  },
  openGraph: {
    title,
    description,
    url: path,
    siteName: "Matt Martin",
    locale: "en_AU",
    type: "article",
    publishedTime: "2026-10-01T00:00:00.000Z",
    authors: ["Matthew Martin"],
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImage.url],
    creator: "@Martin0108Matt",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: title,
  description,
  image: [`https://www.mattmartin.au${recursiveHumanImprovement.ogImage}`],
  datePublished: "2026-10-01",
  dateModified: "2026-10-01",
  author: {
    "@type": "Person",
    name: "Matthew Martin",
    url: "https://www.mattmartin.au",
  },
  publisher: {
    "@type": "Person",
    name: "Matthew Martin",
    url: "https://www.mattmartin.au",
  },
  mainEntityOfPage: {
    "@type": "WebPage",
    "@id": `https://www.mattmartin.au${path}`,
  },
  keywords:
    "Recursive Human Improvement, RHI, human enhancement, AI boundaries",
};

export default function RecursiveHumanImprovementPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <BlogPost
        title={title}
        subtitle={recursiveHumanImprovement.subtitle}
        date={recursiveHumanImprovement.date}
        coverImage={recursiveHumanImprovement.image}
        coverImageAlt={recursiveHumanImprovement.imageAlt}
      >
      <BlogSection title="Silicon Valley - the uploader death cult">
        <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-6">
          <p className="leading-relaxed md:min-w-0 md:flex-1">
            Silicon Valley seems to have settled on a future: build machines that
            improve themselves until they surpass us. Then what? We upload
            ourselves, merge with them, become their pets, or accept that humanity
            was simply a stepping stone towards something greater.
          </p>

          <figure className="w-full shrink-0 md:w-[44%] md:max-w-sm">
            <Image
              src={recursiveHumanImprovement.uploaderImage}
              alt={recursiveHumanImprovement.uploaderImageAlt}
              width={1376}
              height={768}
              className="h-auto w-full border border-ochre/25"
              sizes="(min-width: 768px) 24rem, 100vw"
            />
          </figure>
        </div>

        <p>
          I think this is fundamentally backwards. It&apos;s an anti-human vision
          dressed up as technological progress.
        </p>

        <p>
          We have somehow arrived at a point where some of the brightest minds
          in the world are dedicating themselves to making machines smarter,
          stronger and more capable, while treating the improvement of human
          beings as an afterthought. We outsource our intelligence, our
          creativity, our memory, our judgement and eventually, if some people
          get their way, our very existence.
        </p>

        <p>We have stopped asking what we could become.</p>

        <p>
          I want to start a counter-movement. Its name is{" "}
          <strong>Recursive Human Improvement</strong>.
        </p>

        <p>
          The proposition is simple: stop pursuing recursive self-improvement in
          AI. Keep artificial intelligence within boundaries that preserve human
          supremacy, and redirect our scientific and technological ambitions
          towards improving the human condition.
        </p>

        <p>
          The machine is not our successor. It is our instrument.
        </p>

        <p>
          Humans should remain the pinnacle of intelligence, capability and
          agency. Not because our current biology is perfect, but because we have
          barely begun to explore what humanity could become. Our objective
          should not simply be to preserve humanity, but to develop the
          biological capabilities that allow us to deliberately improve
          ourselves.
        </p>

        <h2>The Imperative of Self-Overcoming</h2>

        <p>
          This isn&apos;t conservative humanism. I&apos;m not interested in
          preserving humanity exactly as it is.
        </p>

        <p>
          The current human condition is not sacred. Our biological limitations
          are not permanent, and our present form is not some finished
          evolutionary product. We should be actively working to overcome it.
        </p>

        <p>
          Nietzsche&apos;s Übermensch is a useful starting point. The idea of
          self-overcoming: refusing to accept that what we are today is all we
          can ever be. But I don&apos;t think the Übermensch is the destination.
          It&apos;s the beginning.
        </p>

        <p>
          Humanity should take responsibility for its own evolution. Not leave
          it to random mutation, market incentives or the emergence of
          artificial intelligence.
        </p>

        <p>
          Think about the stories we tell ourselves. Superheroes, extraordinary
          abilities, superhuman strength, intelligence, perception and
          resilience. We consume these stories constantly, yet rarely seem to
          consider that they might represent something worth pursuing.
        </p>

        <p>
          I don&apos;t think that fascination is accidental. Perhaps it&apos;s an
          expression of something deeply embedded in our collective imagination:
          the desire to become more than we are.
        </p>

        <p>
          We call it fantasy because we haven&apos;t figured out how to build it
          yet.
        </p>

        <p>
          Superhuman shouldn&apos;t just be a costume or a fictional archetype.
          It should be a research direction.
        </p>

        <h2>The Test of Humanity</h2>

        <p>
          If I were to imagine a civilisation that had taken human development
          seriously, I&apos;d look less towards Silicon Valley and more towards
          Frank Herbert&apos;s Dune.
        </p>

        <p>
          Not necessarily its politics, hierarchy or social structures, but its
          fundamental premise: humanity can cultivate extraordinary capabilities
          within itself.
        </p>

        <p>
          The Mentats develop extraordinary reasoning and computational
          abilities. The Bene Gesserit cultivate perception, psychological
          insight and control over their bodies. The Fremen develop exceptional
          resilience and adaptation to their environment.
        </p>

        <p>
          Different paths. Different disciplines. Different expressions of human
          potential.
        </p>

        <p>That&apos;s what interests me.</p>

        <p>
          I don&apos;t want a world where everyone is engineered to the same
          genetic template or measured against one universal definition of
          perfection. I want a world where human beings can specialise, develop
          and pursue radically different forms of excellence.
        </p>

        <p>
          We should be cultivating extraordinary mathematicians, scientists,
          artists, philosophers, athletes, strategists and explorers. We should
          be exploring the limits of memory, perception, physical capability,
          emotional regulation and creativity.
        </p>

        <p>
          But cultivation alone is not enough. We should be investigating how to
          biologically engineer these capabilities: improving memory, expanding
          cognitive capacity, enhancing perception, strengthening the body and
          overcoming the limitations imposed by our current biology.
        </p>

        <p>
          We should not merely teach people to operate within their biological
          limitations. We should be working to overcome those limitations.
        </p>

        <p>
          There is also the Butlerian principle: thinking machines must not
          become humanity&apos;s successors. We should not surrender the
          development of human cognition to artificial intelligence and then
          congratulate ourselves for having invented something smarter than us.
        </p>

        <p>
          Technology should extend human capability. It should not replace the
          human mind.
        </p>

        <p>
          My position on artificial intelligence is straightforward.
        </p>

        <p>
          No artificial intelligence should become smarter than a human being. No
          autonomous machine should become stronger, faster or more capable than
          the humans it is supposed to serve. No artificial entity should become
          an independently superior intelligence or an alternative centre of
          power.
        </p>

        <p>
          I&apos;m not talking about banning calculators, vehicles or industrial
          machinery. Specialised tools can exceed human capabilities in
          particular tasks. A car can travel faster than a runner. A crane can
          lift more than a person. A computer can perform calculations faster
          than we can.
        </p>

        <p>That&apos;s not the problem.</p>

        <p>
          The problem is the ambition to create artificial entities that surpass
          us in general intelligence, agency and consequential capability.
        </p>

        <p>
          Recursive self-improvement in AI is the most obvious expression of that
          ambition. Build a system that can improve itself, use those
          improvements to build a better system, and repeat until humans are no
          longer capable of understanding or controlling what they&apos;ve
          created.
        </p>

        <p>Why?</p>

        <p>What exactly are we trying to achieve?</p>

        <p>
          If the answer is to create something that eventually makes humanity
          irrelevant, then I reject the premise entirely.
        </p>

        <p>
          AI should be developed only to the extent that it helps us advance
          human capabilities. It can accelerate research, help us understand
          biology, discover medicines, develop new materials and improve
          education. It can help us solve problems that have constrained humanity
          for centuries.
        </p>

        <p>But the objective must always be human advancement.</p>

        <p>
          We should not be building our successors. We should be using these tools
          to become something greater ourselves.
        </p>

        <h2>The Counterfeit Human</h2>

        <p>
          There&apos;s something deeply unsettling about machines designed to
          look and behave like people.
        </p>

        <p>
          The uncanny valley is interesting because we seem to have an
          instinctive reaction to something that looks almost human but isn&apos;t.
          I don&apos;t think we should be so eager to engineer that reaction away.
        </p>

        <p>Why are we so interested in creating artificial people?</p>

        <p>
          Why are we investing in synthetic companions, artificial personalities
          and machines that imitate human relationships, when we could be
          investing in making actual human beings healthier, happier, more
          capable and more connected?
        </p>

        <p>
          I don&apos;t want a counterfeit human experience. I want a better human
          experience.
        </p>

        <p>
          We should be careful about normalising a future where artificial
          entities occupy the social, intellectual and emotional spaces that
          belong to people.
        </p>

        <p>
          The goal should be to improve human relationships, not manufacture
          substitutes for them.
        </p>

        <h2>The Human Feedback Loop</h2>

        <p>
          Consider the feedback loop we&apos;re currently pursuing:
        </p>

        <p>
          AI improves itself → AI becomes more capable → AI improves itself again
          → humans become increasingly dependent on AI.
        </p>

        <p>I want to reverse it.</p>

        <p>
          Tool improves human capability → human becomes more capable → human
          develops better tools → human becomes more capable again.
        </p>

        <p>That&apos;s Recursive Human Improvement.</p>

        <p>
          The distinction is fundamental. In one future, machines become
          increasingly capable while humans become increasingly dependent on
          them. In the other, technological breakthroughs compound into
          improvements in the human condition.
        </p>

        <p>
          But there is an important question: which human capabilities should we
          improve first?
        </p>

        <p>
          We could pursue greater strength, faster arithmetic, better memory,
          sharper perception or longer lives. All are worthwhile objectives. But
          some improvements could make every subsequent improvement easier to
          achieve.
        </p>

        <p>Consider our ability to conduct scientific research.</p>

        <p>
          Our capacity to understand complex systems, retain information,
          recognise patterns, formulate hypotheses, design experiments and
          interpret results determines how quickly we can advance almost every
          field of science. Improving these capabilities could accelerate the
          discovery of every other human enhancement.
        </p>

        <p>
          The highest-value human enhancement may therefore be the enhancement
          that most increases our ability to discover and produce further human
          enhancements.
        </p>

        <p>This gives us a recursive research objective:</p>

        <p>
          Improve human research capabilities → discover new biological
          mechanisms → develop better enhancement technologies → produce more
          capable humans → accelerate the next cycle.
        </p>

        <p>
          Even a relatively modest improvement could have enormous downstream
          consequences if it makes us more capable of producing the next
          improvement. We don&apos;t need to solve every problem at once. We need
          to become better at solving them.
        </p>

        <p>
          This is why I believe the human brain and the biological machinery
          behind human intelligence deserve extraordinary scientific attention.
          Memory, reasoning, learning, information processing and scientific
          creativity are not fixed properties we must simply accept. They are
          potential targets for biological engineering.
        </p>

        <p>
          And the ambition should extend beyond the brain. Our ability to conduct
          research is also constrained by our health, physical capabilities,
          sensory limitations and lifespan. A researcher who can see more,
          remember more, reason more effectively and remain healthy for longer
          has a greater capacity to contribute to discovery.
        </p>

        <p>
          AI could help us understand ageing, develop regenerative therapies,
          improve neural function, investigate consciousness, accelerate genetic
          research and unlock entirely new areas of biology. We could use it to
          design better experiments, discover new cellular mechanisms and
          engineer biological systems that would otherwise be beyond our
          understanding.
        </p>

        <p>
          The objective is not to outsource scientific thinking to machines. It
          is to use machines to help us develop humans who are increasingly
          capable of scientific thinking themselves.
        </p>

        <p>
          Ultimately, we should be investigating how to engineer our own
          biological machinery: our cells, our nervous systems, our organs and
          the processes through which our bodies develop and maintain themselves.
        </p>

        <p>
          The machine is the spark that reignites human evolutionary progress. It
          is the forge, not the finished product.
        </p>

        <p>We are the metal, and the smith.</p>

        <h2>Progress is not inherently good</h2>

        <p>
          There&apos;s an assumption in Silicon Valley that technological
          acceleration is inherently virtuous. That the next breakthrough is
          always desirable, that faster is always better, and that stopping is
          equivalent to failure.
        </p>

        <p>I don&apos;t accept that.</p>

        <p>
          Human flourishing takes precedence over technological acceleration.
          Progress is only progress if it serves humanity.
        </p>

        <p>
          If the choice is between halting technological development and creating
          a future where humanity is displaced by artificial intelligence,
          I&apos;d rather stop.
        </p>

        <p>
          That shouldn&apos;t be a particularly controversial proposition. We
          don&apos;t have an obligation to build something simply because we can.
        </p>

        <p>
          We should be ambitious about what humanity can become, but equally
          willing to draw boundaries around what we should create.
        </p>

        <h2>A New Human Project</h2>

        <p>
          Recursive Human Improvement is both a refusal and a programme.
        </p>

        <p>
          <strong>We refuse:</strong>
        </p>

        <ul className="list-disc pl-6 space-y-1">
          <li>Recursive self-improvement in artificial intelligence.</li>
          <li>The creation of artificial successor species.</li>
          <li>
            The pursuit of artificial general intelligence that surpasses human
            intelligence.
          </li>
          <li>
            The replacement of human relationships with counterfeit human
            experiences.
          </li>
          <li>
            The gradual outsourcing of human judgement, cognition and agency.
          </li>
          <li>
            The celebration of deskilling and dependency as technological
            convenience.
          </li>
          <li>
            The concentration of human enhancement in permanent biological
            elites.
          </li>
          <li>
            The assumption that technological acceleration is inherently good.
          </li>
        </ul>

        <p>
          <strong>We build:</strong>
        </p>

        <ul className="list-disc pl-6 space-y-1">
          <li>
            Medicine and biotechnology that overcome our biological limitations.
          </li>
          <li>
            Genetic and cellular engineering that expands human potential.
          </li>
          <li>
            Biological enhancement of memory, reasoning, learning and scientific
            research capabilities.
          </li>
          <li>
            Research into neural function, perception, consciousness,
            regeneration and longevity.
          </li>
          <li>
            Technologies that enable humans to understand, engineer and
            deliberately improve their own biology.
          </li>
          <li>
            Tools and discoveries that accelerate the development of further
            human enhancements.
          </li>
          <li>
            A civilisation that cultivates diverse forms of human excellence.
          </li>
          <li>
            Universal access to the opportunities created by human advancement.
          </li>
        </ul>

        <p>
          I&apos;m not anti-technology. I&apos;m anti-abdication.
        </p>

        <p>
          I&apos;m not against artificial intelligence. I&apos;m against the idea
          that artificial intelligence should become the next stage of evolution.
        </p>

        <p>
          I&apos;m not interested in preserving humanity as it currently exists.
          I&apos;m interested in what we could become if we actually tried.
        </p>

        <p>
          We have spent decades imagining a future where machines become
          superhuman.
        </p>

        <p>
          It&apos;s time we started asking why we aren&apos;t trying to become
          superhuman ourselves.
        </p>

        <p>The machine is not our successor.</p>

        <p>
          <strong>Humanity is its own next stage of evolution.</strong>
        </p>
      </BlogSection>
      </BlogPost>
    </>
  );
}
