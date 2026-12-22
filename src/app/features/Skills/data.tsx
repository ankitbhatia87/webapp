import { CodeIcon, QualityIcon, TargetIcon, TeamIcon } from "./icons";
import { Skill } from "./interface";

export const SKILLS: Skill[] = [
  {
    title: "Technical depth",
    description:
      "Hands-on across the modern frontend stack, from component design and state management to rendering strategy, performance tuning and the build pipeline.",
    tags: ["React", "Next.js", "TypeScript", "Node.js"],
    icon: <CodeIcon />
  },
  {
    title: "Leadership & collaboration",
    description:
      "I lead by unblocking: mentoring engineers, aligning product, design and engineering, and building teams that own their outcomes.",
    tags: ["Mentoring", "Tech leadership", "Cross-functional"],
    icon: <TeamIcon />
  },
  {
    title: "Outcome-driven delivery",
    description:
      "I start from the problem the business needs solved, break it into small shippable steps and measure what actually changed.",
    tags: ["Product thinking", "Iterative delivery", "Measurable impact"],
    icon: <TargetIcon />
  },
  {
    title: "Quality that scales",
    description:
      "Performance budgets, automated tests and accessibility checks built into the workflow, so quality holds as the codebase and the team grow.",
    tags: ["Core Web Vitals", "Testing", "Accessibility"],
    icon: <QualityIcon />
  }
];
