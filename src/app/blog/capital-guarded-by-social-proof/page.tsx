import React from "react";
import Image from "next/image";
import BlogPost from "../components/BlogPost";
import BlogSection from "../components/BlogSection";
import type { Metadata } from "next";
import { capitalGuardedBySocialProof } from "../content/capital-guarded-by-social-proof";

const title = capitalGuardedBySocialProof.title;
const description = capitalGuardedBySocialProof.metaDescription;
const path = `/blog/${capitalGuardedBySocialProof.slug}`;
const ogImage = {
  url: capitalGuardedBySocialProof.ogImage,
  width: 1200,
  height: 630,
  alt: capitalGuardedBySocialProof.imageAlt,
};

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "AI and employment",
    "social proof",
    "capital",
    "universal basic income",
    "Recursive Human Improvement",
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
    publishedTime: "2026-12-20T00:00:00.000Z",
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
  image: [`https://www.mattmartin.au${capitalGuardedBySocialProof.ogImage}`],
  datePublished: "2026-12-20",
  dateModified: "2026-12-20",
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
    "AI and employment, social proof, capital, universal basic income, Recursive Human Improvement",
};

function TownFigure({
  src,
  alt,
  caption,
  width,
  height,
}: {
  src: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}) {
  return (
    <figure className="my-8">
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        className="h-auto w-full border border-ochre/25 [image-rendering:pixelated]"
        sizes="(min-width: 896px) 65ch, 100vw"
      />
      <figcaption className="mt-3 text-sm leading-relaxed text-parchment/60">
        {caption}
      </figcaption>
    </figure>
  );
}

export default function CapitalGuardedBySocialProofPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <BlogPost
        title={title}
        subtitle={capitalGuardedBySocialProof.subtitle}
        date={capitalGuardedBySocialProof.date}
        coverImage={capitalGuardedBySocialProof.image}
        coverImageAlt={capitalGuardedBySocialProof.imageAlt}
        footerImage={capitalGuardedBySocialProof.footerImage}
        footerImageAlt={capitalGuardedBySocialProof.footerImageAlt}
      >
        <BlogSection title="A Popular Story About the Future">
          <p>
            There is a story about AI that has become very popular. The machines
            will do the work. Scarcity will end. Jobs will become optional.
            Capitalism, which existed to manage scarcity, will have nothing left
            to manage. People will live on a universal income, a high income, a
            dividend, a handout from the state.
          </p>

          <p>I think this is wrong.</p>

          <p>
            I have been thinking a lot about AI and employment. I have also done
            some experimentation. What I have seen is that the scarce machines
            at the frontier are still scarce, and the people trusted to operate
            them still have to prove they are fit to do so.
          </p>

          <p>
            There is a cyclotron at the bottom of a university. It costs
            millions. There are only so many of them. The machine can do work
            that no amount of raw curiosity can do on its own. Someone has to be
            trusted to operate it.
          </p>

          <p>That person is a research scientist.</p>

          <p>
            They arrived there because they produced social proof. Grades.
            Publications. A supervisor&apos;s name. A grant committee willing to
            say: this is the right person to put in front of this capital.
          </p>

          <p>
            The same equation sits in industry. Nvidia&apos;s chip manufacturing
            depends on machines that cost on the order of $200 million. There is
            a limited number of them. That is a scarcity equation. Whoever
            operates that capital has already convinced someone that they are
            fit to use it.
          </p>

          <p>Capital is guarded by social proof.</p>
        </BlogSection>

        <BlogSection title="The Lock on the Machine">
          <p>
            A university does not hand a multi-million dollar cyclotron to the
            most enthusiastic person in the building. It hands the machine to
            the person whose record says they will use it well.
          </p>

          <p>
            An investor does not fund a plan because the founder is clever in
            the abstract. They fund a person whose story, network and prior work
            make the risk feel acceptable.
          </p>

          <p>
            A company gives an engineer computers, a token budget, colleagues,
            designers and product people because hiring already treated that
            engineer as a safe operator of the firm&apos;s capital.
          </p>

          <p>
            In each case the scarce thing is the capital. Social proof is the
            lock.
          </p>

          <p>
            Grades and institutions still matter. They matter because they are
            how owners of capital select people who look fit to use expensive
            tools. The credential is a signal. The machine is the prize.
          </p>

          <p>This is why I think so little has changed with AI.</p>
        </BlogSection>

        <BlogSection title="AI Is Capital">
          <p>
            As a software engineer, my interest is software, which necessitates
            that I take hardware seriously. It is in my best interests now to
            own or rent compute resources, GPUs, networks, and convert them into
            useful products.
          </p>

          <p>
            I can do that through employment. My company has a token budget. It
            provides computers and offices. It gets marketing people, product
            people and designers working with engineers to achieve a
            customer&apos;s end goal. I can be employed as part of that company.
          </p>

          <p>Or, if I can obtain capital, I can create my own.</p>

          <p>AI does not own capital.</p>

          <p>
            AI <em>is</em> capital.
          </p>

          <p>
            The gatekeepers of that capital still operate in exactly the same
            way. If you have good networking, a plan, good leadership skills,
            and you can convince people that building your ideas out will
            generate money, you will get the tokens, the compute and the teams.
            Then you will try your luck in the market.
          </p>

          <p>
            The models did not replace that process. They became one more
            expensive instrument inside it.
          </p>
        </BlogSection>

        <BlogSection title="A Hundred Dollars of Tokens">
          <p>There is another end of this, and it matters.</p>

          <p>Some capital has become cheap.</p>

          <p>
            If I put $100 into Cursor tokens every month, and it makes me
            $20,000 profit, I am certainly not going to be considered
            unemployed. I also will not be asking for handouts.
          </p>

          <p>
            That person converted a small amount of capital into a large return.
            They had to know what to build, finish it, and find someone who
            would pay. The tokens did not do that on their own. The tokens were
            the instrument. The agency was human.
          </p>

          <p>
            The cyclotron is still scarce. The $200 million tool is still
            scarce. A company&apos;s token budget is still scarce.
          </p>

          <p>What has changed is the path to social proof.</p>

          <p>
            A person can now start with a smaller instrument. The barrier to
            obtaining social proof is lower. The upfront time investment is
            lower. The odds of producing something that works are better. If
            they can take that small amount of capital and turn it into a
            result, they have evidence. That evidence is social proof. It is how
            they become someone who can be trusted with more.
          </p>

          <p>Proof compounds.</p>

          <p>
            Use a little capital well, and you become someone who can raise a
            larger budget, hire a team, or walk into a room and ask for the next
            machine.
          </p>
        </BlogSection>

        <BlogSection title="The People Who Do the Work">
          <p>
            I see people saying that after some AI singularity, people will rely
            on the state for handouts.
          </p>

          <p>I don&apos;t see it.</p>

          <p>
            I see people using machines and AI to produce valuable outcomes for
            society. I see people doing things that they are most interested in.
          </p>

          <p>
            A photographer is empowered by AI. They are no longer limited to
            point and shoot and Adobe software. They can pursue whatever their
            imagination empowers them to do. They will do it better than someone
            who was never a photographer, because there is a certain level of
            imagination and intuition involved in visualising those outcomes.
          </p>

          <p>If I walk into a bakery, the baker is still the person at the centre of it.</p>

          <p>
            Today that baker is already working with machines. Mixers, ovens,
            proofers, cold rooms. The work is physical, early, and skilled. They
            know the dough, the timing, the room. The machines take some of the
            hours out of the day and make the goods more consistent. The baker
            still owns or rents those machines. They still decide what to bake.
            They still have to sell it.
          </p>

          <p>
            In the future I expect that same baker to have sensors and AI in the
            shop. Temperature, humidity, timing, waste, demand. The system
            watches the process and takes more of the repetitive hours off them.
            The baker&apos;s day looks less like fighting the clock and more
            like running the craft: what to make, how it should taste, who it is
            for.
          </p>

          <p>
            The baker does not disappear. They own the machines, or they work
            for someone who does. They invest in the next tool because it
            improves the business and the output. People still come in for the
            bread. The life of the baker gets better because the baker is still
            the one directing the shop.
          </p>

          <figure className="mx-auto my-8 w-[70%] max-w-sm">
            <Image
              src={capitalGuardedBySocialProof.bakerImage}
              alt={capitalGuardedBySocialProof.bakerImageAlt}
              width={1376}
              height={768}
              className="h-auto w-full border border-ochre/25"
              sizes="(min-width: 640px) 24rem, 70vw"
            />
          </figure>

          <p>
            The domain still belongs to the person who can see the outcome. The
            machine extends that person. It does not invent the taste, the eye,
            or the reason for making the thing in the first place.
          </p>
        </BlogSection>

        <BlogSection title="Direction Does Not Emerge">
          <p>I have done some experimentation with this.</p>

          <p>
            I built a little AI town and left agents in it to do things. They
            walk, work, chat, and raise buildings. They do not make a society. I
            have to provide the direction. I have to create the values for them.
            Then they will act it out.
          </p>

          <TownFigure
            src="/images/blog/anima-town-overview.png"
            alt="Anima, a small AI town with named workplaces, houses, a mayor's hall, a school and a farm"
            caption="Anima. The agents can walk, work and build. The town still has a shape because someone gave it one."
            width={762}
            height={882}
          />

          <TownFigure
            src="/images/blog/anima-aeris-interior.png"
            alt="Inside Aeris Bank in Anima, with a vault, ledgers and a backlog desk"
            caption="Inside one of the workplaces. The work is written down before anyone acts it out."
            width={1167}
            height={841}
          />

          <p>
            That is the part I think people skip when they talk about handing
            the future to machines. Capability is one thing. Purpose is another.
            A town of agents can move, work, talk and build. Without someone
            supplying the values, it is activity without a civilisation.
          </p>

          <p>Our human frontier is ownership and agency.</p>

          <p>
            Who owns the machines. Who decides what they are for. Who is willing
            to take the capital, point it at an outcome, and live with the
            result.
          </p>
        </BlogSection>

        <BlogSection title="Before We Talk About Handouts">
          <p>
            I think we should stop before we even consider government handouts
            as the future, and think about incentives.
          </p>

          <p>
            If you receive money and resources for doing nothing, what are we
            incentivising?
          </p>

          <p>What system would lead to the highest good?</p>

          <p>What makes a flourishing civilisation?</p>

          <p>
            I think capitalism is part of a response to that, even though most
            people just consider it a means of managing resource scarcity.
          </p>

          <p>There is never resource abundance.</p>

          <p>
            Even when some goods get cheaper, something remains scarce.
            Attention is the one I keep coming back to. What determines who
            should pay attention to what? Capital, ownership and the market are
            part of how a society answers that. A transfer for doing nothing
            answers a different question, and it answers it by removing the
            conversion of effort into value from the centre of the arrangement.
          </p>

          <p>
            The post-scarcity story skips the machines, the fabs, the power, and
            the people who decide what is worth making. Cheaper tokens do not
            create an infinite supply of the instruments that sit at the
            frontier. Attention does not become abundant because a model can
            write a paragraph.
          </p>

          <p>
            If a person can rent cheap capital and turn it into a livelihood,
            the first work is helping people get that capital and learn to use
            it. The social proof that unlocks the expensive machines still has
            to be earned. That is a harder and more interesting problem than
            designing a life on the other side of work.
          </p>
        </BlogSection>

        <BlogSection title="Who Owns the Agent?">
          <p>
            The final question is when we would feel confident that handing over
            capital and agency to AI would actually result in a highly
            productive, high-return outcome.
          </p>

          <p>
            If that were to happen, would we then experience mass unemployment
            and a resulting welfare state?
          </p>

          <p>In this scenario: who owns that AI agent?</p>

          <p>It is still the same question.</p>

          <p>
            The AI is just capital, the same way a human brain is in this
            service economy. A trained mind has always been something a firm
            could hire, a founder could apply, and an owner could put to work.
            If the agent can produce value, the value still accrues to whoever
            owns it, rents it, or is employed by the person who does.
          </p>

          <p>
            Mass unemployment, if it ever arrived, would still be an ownership
            story. If a few people own the agents that produce everything, the
            problem is concentration. If ownership is broad, a person living on
            the returns of capital they hold is still inside the same system.
            The welfare state is one possible response to concentrated
            ownership. It is not the automatic result of capable machines.
          </p>

          <p>
            I would want a very high bar before handing capital and agency to an
            AI. High return is not enough.
          </p>

          <p>
            Even if the machine can run a company better than we can, we must
            still be the owner of the company. Never the machine.
          </p>

          <p>
            Intelligence does not make an owner. Capability does not make an
            owner. The AI should never be an owner, no matter how intelligent it
            is. We should be much more careful about giving AI ownership,
            because ownership is where direction lives. The machine can operate.
            It can advise. It can carry out the work. The company, the capital,
            and the purpose stay with us.
          </p>

          <p>
            A human name on the papers is not enough if the machine is the one
            deciding what the firm becomes. The owner still has to own in the
            full sense: to direct, to take responsibility, and to remain the one
            who says what the work is for.
          </p>

          <p>
            That is the heart of it. The machine is an instrument. The moment we
            treat it as the owner of the outcome, we have given away the thing
            that made the cyclotron, the bakery and the software company human
            projects in the first place.
          </p>

          <p>Someone still has to be trusted with the machine.</p>

          <p>Someone still has to decide what it is for.</p>

          <p>
            <strong>That person is us.</strong>
          </p>
        </BlogSection>
      </BlogPost>
    </>
  );
}
