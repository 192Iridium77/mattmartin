import React from "react";
import BlogPost from "../components/BlogPost";
import BlogSection from "../components/BlogSection";
import BlogList from "../components/BlogList";
import type { Metadata } from "next";
import { howToBuildAppsWithParallelAgents } from "../content/how-to-build-apps-with-parallel-agents";

const title = howToBuildAppsWithParallelAgents.title;

export const metadata: Metadata = {
  title: `${title} | Matt Martin`,
  description: howToBuildAppsWithParallelAgents.metaDescription,
  openGraph: {
    title,
    description: howToBuildAppsWithParallelAgents.metaDescription,
  },
};

export default function HowToBuildAppsPage() {
  return (
    <BlogPost
      title={title}
      date={howToBuildAppsWithParallelAgents.date}
    >
      <BlogSection title={title}>
        <p>Today powerful LLM agents have rocked the foundation of software engineering.</p>

        <p>
          For the last half century, code has looked remarkably similar. Scientists were writing
          imperative software in Fortran in the 1950s in much the same style we still write today.
          The syntax evolved, the tooling improved, the hardware became absurdly faster, but
          fundamentally software engineering remained a deeply human process of understanding
          systems and translating intent into code.
        </p>

        <p>LLMs have changed that. But not in the way most people think.</p>

        <h2>The Fantasy of Parallel Software Engineers</h2>

        <p>A common vision of the future looks something like this:</p>

        <ul className="list-disc pl-6 space-y-1">
          <li>Spin up 10 agents</li>
          <li>Assign 10 tickets</li>
          <li>Merge 10 PRs</li>
          <li>Achieve 10x output</li>
        </ul>

        <p>In practice this breaks down very quickly in production environments.</p>

        <p>
          Yes, agents can technically work in parallel. You can isolate them using git worktrees,
          separate branches and local environments. You can even get them to independently
          “complete” tickets.
        </p>

        <p>
          But there is an intrinsic bottleneck: <strong>review</strong>.
        </p>

        <p>
          The agents can complete 10 tickets in a day, but reviewing those tickets is inherently
          single threaded. It requires human focus, direction and understanding of the larger
          system.
        </p>

        <p>And most importantly: the work often is not actually complete.</p>

        <p>
          The biggest issue I see with autonomous agents is confidence without understanding.
        </p>

        <p>They will:</p>

        <ul className="list-disc pl-6 space-y-1">
          <li>make major architectural mistakes,</li>
          <li>misunderstand surrounding patterns,</li>
          <li>violate abstractions,</li>
          <li>duplicate logic,</li>
          <li>silently break conventions,</li>
          <li>claim tasks are complete when they are not.</li>
        </ul>

        <p>
          Even branch management is surprisingly fragile. Agents regularly lose track of their
          worktree boundaries, make changes on the wrong branch or accidentally bleed changes
          across contexts.
        </p>

        <p>The issue is not code generation anymore. The issue is system comprehension.</p>

        <p>
          AI scales local implementation much faster than it scales global understanding. That
          distinction matters enormously.
        </p>

        <h2>Where LLMs Actually Excel</h2>

        <p>
          I think people make a mistake when they talk about AI capability as if it is uniform
          across all engineering work.
        </p>

        <p>It isn’t. The usefulness of an LLM depends heavily on the topology of the task.</p>

        <h3>Finding Bugs</h3>

        <p>Bug fixing is primarily about understanding.</p>

        <p>A production bug can easily be solved in one line. The difficult part is identifying:</p>

        <ul className="list-disc pl-6 space-y-1">
          <li>where the issue originates,</li>
          <li>which assumptions failed,</li>
          <li>whether the bug represents a deeper systemic issue.</li>
        </ul>

        <p>LLMs are genuinely useful here, but mostly as thinking partners:</p>

        <ul className="list-disc pl-6 space-y-1">
          <li>exploring code,</li>
          <li>tracing execution paths,</li>
          <li>debating hypotheses,</li>
          <li>identifying edge cases,</li>
          <li>accelerating investigation.</li>
        </ul>

        <p>The actual fix is often trivial.</p>

        <h3>Broad Structural Changes</h3>

        <p>This is where AI struggles most.</p>

        <p>Large interconnected systems require:</p>

        <ul className="list-disc pl-6 space-y-1">
          <li>architectural awareness,</li>
          <li>historical context,</li>
          <li>understanding tradeoffs,</li>
          <li>understanding team conventions,</li>
          <li>understanding future direction.</li>
        </ul>

        <p>
          AI can assist in tracing a single prop through a React tree or refactoring an isolated
          utility function, but broad system evolution still belongs primarily to engineers.
        </p>

        <p>The larger the blast radius, the more important human judgment becomes.</p>

        <h3>Single File or Isolated Function Changes</h3>

        <p>This is where LLMs are legitimately excellent.</p>

        <p>Constrained contexts with well-defined boundaries are ideal for current models.</p>

        <p>But even here there are subtle issues.</p>

        <p>
          The model often copies patterns from elsewhere in the codebase without communicating
          where those patterns came from. This creates a hidden review burden:
        </p>

        <ul className="list-disc pl-6 space-y-1">
          <li>was this duplication intentional?</li>
          <li>should this logic be shared?</li>
          <li>does a utility already exist?</li>
          <li>is this pattern deprecated?</li>
        </ul>

        <p>
          The generated code may look correct while still slowly degrading the architecture.
        </p>

        <h3>Ticket Creation</h3>

        <p>This is one of the highest leverage uses of AI today.</p>

        <p>Most tickets historically were terrible:</p>

        <ul className="list-disc pl-6 space-y-1">
          <li>vague titles,</li>
          <li>incomplete requirements,</li>
          <li>missing acceptance criteria,</li>
          <li>no technical context.</li>
        </ul>

        <p>
          Given good templates and sufficient repository context, AI can often produce tickets
          better than humans. Not because the model understands product better, but because it is
          extremely good at structured synthesis.
        </p>

        <p>The reduction in effort here is enormous.</p>

        <p>Potentially 80%.</p>

        <h3>PR Creation</h3>

        <p>LLMs are also very good at PR generation.</p>

        <p>Given:</p>

        <ul className="list-disc pl-6 space-y-1">
          <li>commit history,</li>
          <li>ticket information,</li>
          <li>templates,</li>
          <li>repository context,</li>
        </ul>

        <p>they can usually explain:</p>

        <ul className="list-disc pl-6 space-y-1">
          <li>what changed,</li>
          <li>why it changed,</li>
          <li>how it works.</li>
        </ul>

        <p>Where they still struggle is validation:</p>

        <ul className="list-disc pl-6 space-y-1">
          <li>testing instructions,</li>
          <li>rollout concerns,</li>
          <li>production risks,</li>
          <li>edge cases.</li>
        </ul>

        <h3>Unit Tests</h3>

        <p>
          This is another area where AI performs surprisingly well. To the point where it becomes
          tempting to stop reviewing the tests carefully. That is dangerous.
        </p>

        <p>The failures are often subtle:</p>

        <ul className="list-disc pl-6 space-y-1">
          <li>mocking the very component that should be under test,</li>
          <li>testing implementation details instead of behavior,</li>
          <li>generating assertions that still pass after breaking the feature,</li>
          <li>creating tests that merely mirror the implementation.</li>
        </ul>

        <p>The tests look comprehensive while silently providing little protection.</p>

        <h2>Planning is Becoming Overrated</h2>

        <p>
          One of the stranger trends I see emerging is excessive AI-generated planning. Massive
          implementation plans. Massive design docs. Massive task decompositions.
        </p>

        <p>
          In reality, for many engineering tasks, reviewing the plan takes longer than simply
          doing the work.
        </p>

        <p>AI-generated plans often contain:</p>

        <ul className="list-disc pl-6 space-y-1">
          <li>subtle logical flaws,</li>
          <li>incorrect assumptions,</li>
          <li>invented abstractions,</li>
          <li>over-engineered decomposition,</li>
          <li>false certainty.</li>
        </ul>

        <p>The verbosity creates the illusion of rigor.</p>

        <p>
          For many practical engineering tasks, shorter feedback loops are more effective than
          giant speculative planning exercises.
        </p>

        <h2>The Role of the Engineer is Moving Up the Stack</h2>

        <p>As implementation becomes cheaper, engineering value shifts upward.</p>

        <p>The bottleneck is no longer typing speed.</p>

        <p>It is:</p>

        <ul className="list-disc pl-6 space-y-1">
          <li>system understanding,</li>
          <li>architectural judgment,</li>
          <li>prioritization,</li>
          <li>coordination,</li>
          <li>review quality,</li>
          <li>operational awareness.</li>
        </ul>

        <p>This is why I’ve found developer dashboards increasingly valuable.</p>

        <p>A modern engineer is managing far more than code.</p>

        <p>The dashboard I currently want includes:</p>

        <ol className="list-decimal pl-6 space-y-1">
          <li>PR pipeline statuses</li>
          <li>Jira ticket statuses</li>
          <li>What teammates are currently working on</li>
          <li>Deployment monitoring</li>
          <li>Important communications</li>
          <li>AI-level coaching and mentorship insights</li>
          <li>Tracking completed work against engineering competencies</li>
        </ol>

        <p>
          The engineer increasingly becomes the orchestrator of a complex socio-technical system:
        </p>

        <ul className="list-disc pl-6 space-y-1">
          <li>humans,</li>
          <li>agents,</li>
          <li>CI pipelines,</li>
          <li>deployment systems,</li>
          <li>communication platforms,</li>
          <li>product requirements,</li>
          <li>operational metrics.</li>
        </ul>

        <p>
          The implementation layer is being partially commoditized. The coordination layer is
          not.
        </p>

        <h2>The Big Picture Still Belongs to Engineers</h2>

        <p>LLMs are not replacing software engineers. But they are radically changing what software engineering is.</p>

        <p>The industry spent decades optimizing implementation speed:</p>

        <ul className="list-disc pl-6 space-y-1">
          <li>better languages,</li>
          <li>better frameworks,</li>
          <li>better tooling,</li>
          <li>better abstractions.</li>
        </ul>

        <p>
          Now implementation itself is becoming abundant. But understanding remains scarce. And
          software engineering has always ultimately been a problem of understanding.
        </p>
      </BlogSection>
    </BlogPost>
  );
}
