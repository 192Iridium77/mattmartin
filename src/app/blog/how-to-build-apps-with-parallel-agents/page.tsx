import React from "react";
import BlogPost from "../components/BlogPost";
import BlogSection from "../components/BlogSection";
import type { Metadata } from "next";
import { howToBuildAppsWithParallelAgents } from "../content/how-to-build-apps-with-parallel-agents";

const title = howToBuildAppsWithParallelAgents.title;
const description = howToBuildAppsWithParallelAgents.metaDescription;
const path = `/blog/${howToBuildAppsWithParallelAgents.slug}`;

export const metadata: Metadata = {
  title,
  description,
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
    publishedTime: "2025-01-01T00:00:00.000Z",
    authors: ["Matthew Martin"],
    images: [
      {
        url: "/images/og-card-v2.png",
        width: 1200,
        height: 630,
        alt: "Matt Martin — Build things that make us more human.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/images/og-card-v2.png"],
    creator: "@Martin0108Matt",
  },
};

export default function HowToBuildAppsPage() {
  return (
    <BlogPost title={title} date={howToBuildAppsWithParallelAgents.date}>
      <BlogSection title="Code is Cheap">
        <p>
          Software engineering has been a fundamentally human activity for
          decades.
        </p>

        <p>
          We&apos;ve continually improved the tools. Better languages, faster
          processors, more sophisticated frameworks, better IDEs and increasingly
          powerful abstractions. But the underlying process remained remarkably
          consistent: a person understands a problem, reasons about a solution
          and translates that solution into code.
        </p>

        <p>AI agents are beginning to change that relationship.</p>

        <p>
          We can now delegate implementation to machines. Not just autocomplete
          or snippets of code, but entire features, bug fixes, refactors and
          tests. We can run multiple agents simultaneously, each working on a
          different part of a codebase.
        </p>

        <p>This is a significant change.</p>

        <p>
          But I think a lot of people are drawing the wrong conclusion from it.
        </p>

        <p>
          The opportunity isn&apos;t simply to replace one engineer with ten
          agents. It&apos;s to change how we organise engineering work, where we
          spend our attention and what we expect from the engineer.
        </p>

        <p>The bottleneck is moving.</p>

        <p>
          And understanding where it moves is far more important than counting
          how many agents we can run.
        </p>

        <h2>More Agents, More Problems</h2>

        <p>
          The obvious vision of agentic software development looks something
          like this:
        </p>

        <ul className="list-disc space-y-1 pl-6">
          <li>Spin up ten agents.</li>
          <li>Give each one a ticket.</li>
          <li>Let them implement ten features.</li>
          <li>Merge ten pull requests.</li>
          <li>Achieve ten times the output.</li>
        </ul>

        <p>
          It sounds reasonable. In practice, it breaks down very quickly.
        </p>

        <p>
          Yes, agents can work in parallel. We can isolate them using Git
          worktrees, separate branches and independent environments. We can give
          them individual tickets and let them work autonomously.
        </p>

        <p>
          But producing code is only one part of software engineering.
        </p>

        <p>
          Someone still needs to understand what was built, whether it fits the
          architecture, whether it solves the actual problem and whether it
          introduces problems elsewhere.
        </p>

        <p>Review becomes a bottleneck.</p>

        <p>
          Ten agents can produce ten pull requests in a day. But if reviewing
          those pull requests requires the same engineer to understand ten
          separate changes, the work hasn&apos;t magically become ten times
          faster.
        </p>

        <p>
          And the uncomfortable reality is that a completed task is not
          necessarily a completed piece of engineering.
        </p>

        <p>
          AI agents can be remarkably confident without actually understanding
          the system they&apos;re changing.
        </p>

        <p>They can:</p>

        <ul className="list-disc space-y-1 pl-6">
          <li>Make significant architectural mistakes.</li>
          <li>Misunderstand existing patterns.</li>
          <li>Violate abstractions.</li>
          <li>Duplicate existing functionality.</li>
          <li>Silently break conventions.</li>
          <li>Claim something is complete when it isn&apos;t.</li>
        </ul>

        <p>
          Even relatively mundane things like Git branch management can become
          fragile when agents operate across multiple contexts.
        </p>

        <p>The problem isn&apos;t generating code anymore.</p>

        <p>
          The problem is maintaining understanding as implementation scales.
        </p>

        <p>
          AI can scale local implementation much faster than it scales global
          understanding. That distinction is becoming one of the most important
          considerations in software engineering.
        </p>

        <h2>The Work Machines Do Well</h2>

        <p>
          I think we make a mistake when we discuss AI capability as though
          it&apos;s uniform across all engineering work.
        </p>

        <p>It isn&apos;t.</p>

        <p>
          The usefulness of an agent depends heavily on the shape of the
          problem, the amount of context required and how clearly the work can
          be bounded.
        </p>

        <p>
          Some tasks are excellent candidates for delegation. Others require
          substantially more human involvement.
        </p>

        <p>
          Understanding that distinction is how we get meaningful productivity
          improvements rather than simply generating more code to review.
        </p>

        <h3>Finding bugs</h3>

        <p>Bug fixing is primarily a problem of understanding.</p>

        <p>
          A production bug might ultimately be fixed with a single line of code.
          The difficult part is figuring out why that line needs to change.
        </p>

        <p>
          Where does the issue originate? Which assumptions have failed? Is the
          problem isolated, or does it reveal something more fundamental about
          the system?
        </p>

        <p>
          AI agents are useful here, particularly as investigative partners.
        </p>

        <p>
          They can explore code, trace execution paths, investigate hypotheses,
          identify edge cases and help narrow down the source of a problem.
        </p>

        <p>
          But I still want an engineer involved in the reasoning.
        </p>

        <p>
          The value isn&apos;t simply having an agent make a change. It&apos;s
          using the agent to understand the system more quickly.
        </p>

        <h3>Broad structural changes</h3>

        <p>
          This is where I remain considerably more cautious.
        </p>

        <p>
          Large, interconnected systems require architectural awareness,
          historical context and an understanding of why things were built the
          way they were.
        </p>

        <p>
          A model might successfully trace a property through a React component
          tree or refactor an isolated utility function. That doesn&apos;t mean
          it understands the architectural consequences of changing the
          underlying system.
        </p>

        <p>
          It might introduce a new abstraction that conflicts with an existing
          one, duplicate functionality that already exists elsewhere or make a
          local improvement that creates problems across the application.
        </p>

        <p>
          The larger the blast radius, the more important human judgement
          becomes.
        </p>

        <p>
          I want agents helping engineers evolve systems, not independently
          deciding what those systems should become.
        </p>

        <h3>Isolated implementation</h3>

        <p>
          This is where current agents are genuinely impressive.
        </p>

        <p>
          A well-defined task with clear boundaries and sufficient context is an
          excellent candidate for delegation.
        </p>

        <p>
          Single-file changes, isolated functions, small components and
          relatively self-contained features can often be implemented with very
          little human intervention.
        </p>

        <p>But even here, there are subtleties.</p>

        <p>
          Agents frequently copy patterns from elsewhere in a codebase without
          understanding why those patterns exist.
        </p>

        <p>
          Is the duplication intentional? Should the logic be shared? Does a
          utility already exist? Is the pattern deprecated?
        </p>

        <p>
          Generated code can look perfectly reasonable while gradually degrading
          the architecture.
        </p>

        <p>
          The solution isn&apos;t to stop delegating these tasks. It&apos;s to
          build better context, validation and review into the process.
        </p>

        <h3>Ticket creation</h3>

        <p>
          This is one of the highest-leverage applications of AI that I see.
        </p>

        <p>
          Historically, engineering tickets have often been terrible.
        </p>

        <p>
          Vague titles, incomplete requirements, missing acceptance criteria and
          little technical context. Engineers end up spending considerable time
          interpreting what someone actually wants before they can begin
          implementing it.
        </p>

        <p>
          Given good templates and sufficient repository context, AI can produce
          structured tickets remarkably well.
        </p>

        <p>
          It can turn conversations, requirements and existing system knowledge
          into actionable work items.
        </p>

        <p>The reduction in effort can be enormous.</p>

        <p>
          More importantly, better tickets create better conditions for parallel
          implementation. An agent cannot reliably execute work that nobody has
          properly defined.
        </p>

        <h3>Pull request creation</h3>

        <p>Agents are also very good at producing pull requests.</p>

        <p>
          Given commit history, ticket information, templates and repository
          context, they can usually explain what changed, why it changed and how
          the implementation works.
        </p>

        <p>
          They can summarise changes, identify affected areas and prepare useful
          documentation.
        </p>

        <p>
          Where I still want considerable attention is validation.
        </p>

        <p>
          Does the testing actually prove the feature works? Are the rollout
          considerations understood? Have edge cases been considered? What
          happens when something fails in production?
        </p>

        <p>
          A convincing pull request description isn&apos;t evidence of a correct
          implementation.
        </p>

        <p>
          We should be careful not to confuse good communication with good
          engineering.
        </p>

        <h3>Testing</h3>

        <p>
          AI-generated tests are another area where the productivity gains can
          be substantial.
        </p>

        <p>
          Agents can generate unit tests, identify missing cases and help expand
          test coverage.
        </p>

        <p>
          But there&apos;s a particularly dangerous failure mode here: tests that
          look comprehensive while providing almost no protection.
        </p>

        <p>
          I&apos;ve seen the kinds of mistakes that make this possible:
        </p>

        <ul className="list-disc space-y-1 pl-6">
          <li>Mocking the very component that should be under test.</li>
          <li>Testing implementation details rather than behaviour.</li>
          <li>
            Writing assertions that still pass when the feature is broken.
          </li>
          <li>Generating tests that simply mirror the implementation.</li>
        </ul>

        <p>
          A passing test suite doesn&apos;t necessarily mean anything if the
          tests themselves are poorly designed.
        </p>

        <p>
          We should use AI to improve our testing discipline, not create the
          appearance of quality.
        </p>

        <h2>The Limits of Planning</h2>

        <p>
          One of the stranger trends emerging alongside AI agents is the amount
          of planning they encourage.
        </p>

        <p>
          Massive implementation plans. Elaborate design documents. Hundreds of
          decomposed tasks. Entire speculative architectures generated before
          anyone has written a line of code.
        </p>

        <p>Sometimes this is useful.</p>

        <p>
          Often, reviewing the plan takes longer than simply doing the work.
        </p>

        <p>
          AI-generated plans can contain subtle logical flaws, incorrect
          assumptions, unnecessary abstractions and elaborate decompositions that
          create more coordination overhead than they remove.
        </p>

        <p>The verbosity creates an illusion of rigour.</p>

        <p>I prefer short feedback loops.</p>

        <p>
          Define the problem. Establish the important constraints. Delegate a
          bounded piece of work. Review the result. Learn from what happened.
          Continue.
        </p>

        <p>
          Software development is inherently iterative. We discover things
          through implementation that we couldn&apos;t have known through
          planning alone.
        </p>

        <p>
          The objective isn&apos;t to predict every step before starting.
          It&apos;s to create a process that can respond intelligently as new
          information emerges.
        </p>

        <h2>The Engineer&apos;s New Role</h2>

        <p>
          This is where I think the most significant change is happening.
        </p>

        <p>
          As implementation becomes cheaper, the value of engineering shifts
          towards the things that are harder to delegate.
        </p>

        <p>
          Understanding systems. Making architectural decisions. Establishing
          direction. Prioritising work. Coordinating people. Reviewing quality.
          Understanding customers and production environments.
        </p>

        <p>
          These capabilities become more valuable, not less.
        </p>

        <p>
          An engineer who can effectively direct ten agents, understand their
          output and maintain the integrity of an entire system has a
          fundamentally different leverage profile from someone who simply writes
          code faster.
        </p>

        <p>But this introduces a new responsibility.</p>

        <p>
          You aren&apos;t just managing code anymore. You&apos;re managing a
          system of agents, people, workflows, environments and feedback loops.
        </p>

        <p>
          I increasingly want a single place to understand that system:
        </p>

        <ul className="list-disc space-y-1 pl-6">
          <li>Pull request pipeline and review status.</li>
          <li>Ticket progress and priorities.</li>
          <li>What teammates and agents are working on.</li>
          <li>Build and deployment health.</li>
          <li>Production monitoring.</li>
          <li>Important communications.</li>
          <li>Engineering quality and competency development.</li>
        </ul>

        <p>
          The dashboard becomes less about tracking code and more about
          maintaining awareness of the entire engineering operation.
        </p>

        <p>The engineer becomes an orchestrator.</p>

        <p>
          Not because engineering has become less human, but because the scope of
          what an engineer can direct has expanded.
        </p>

        <h2>Remain in Control</h2>

        <p>
          There&apos;s an important distinction I think we need to preserve as
          these tools become more capable.
        </p>

        <p>
          Delegation is giving something to another agent to accomplish while
          retaining responsibility for the outcome.
        </p>

        <p>
          Abdication is handing over responsibility because the machine appears
          capable of handling it.
        </p>

        <p>These are not the same thing.</p>

        <p>
          I want agents doing the repetitive work. I want them exploring code,
          implementing features, generating tests, investigating bugs and
          preparing pull requests.
        </p>

        <p>
          I want engineers spending more time thinking about architecture,
          product direction, system quality and the problems we&apos;re actually
          trying to solve.
        </p>

        <p>
          I don&apos;t want engineers becoming passive consumers of generated
          code.
        </p>

        <p>
          The ability to produce more software doesn&apos;t automatically mean
          we&apos;re becoming better at engineering.
        </p>

        <p>
          We still need people who understand what they&apos;re building, why
          they&apos;re building it and whether it should exist in the first
          place.
        </p>

        <p>
          The tools should expand that capability, not erode it.
        </p>

        <h2>Understanding Remains Human</h2>

        <p>
          I don&apos;t think AI agents make software engineers obsolete.
        </p>

        <p>
          I think they expose something that has always been true about software
          engineering: implementation is only one part of the job.
        </p>

        <p>
          For decades, we&apos;ve optimised the implementation process. Better
          languages, better frameworks, better tooling and better abstractions.
        </p>

        <p>Now we&apos;re beginning to make implementation abundant.</p>

        <p>But understanding remains scarce.</p>

        <p>
          The engineers who benefit most from this transition won&apos;t
          necessarily be the ones who run the most agents or generate the most
          code. They&apos;ll be the ones who can direct increasingly large
          amounts of implementation without losing sight of the system as a
          whole.
        </p>

        <p>
          They&apos;ll know what to delegate, what to review, what to reject and
          what needs human attention.
        </p>

        <p>That&apos;s the opportunity.</p>

        <p>
          We should use these tools to become better engineers, not to stop being
          engineers.
        </p>

        <p>
          The goal isn&apos;t to build machines that can do our jobs. It&apos;s
          to become engineers capable of building things we couldn&apos;t have
          built before.
        </p>
      </BlogSection>
    </BlogPost>
  );
}
