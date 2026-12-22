import { MilestoneKind } from "./enum";
import { Milestone } from "./interface";

const { Career, Life } = MilestoneKind;

export const MILESTONES: Milestone[] = [
  {
    from: 1987,
    to: 2004,
    title: "The early years",
    description:
      "Born in Delhi and started school a year early. In 1993 my father survived a massive heart attack, which shook my world. I went on to be named best student in class 9, played cricket and volleyball, and finished high school dreaming of becoming an actor.",
    tags: ["Delhi", "Ahead of time", "Best student", "Zonal cricket champions", "Acting"],
    kind: Life
  },
  {
    from: 2008,
    title: "My first job",
    description: "Graduated with a Bachelor of Science and started my career as a web designer.",
    tags: ["BSc", "Web Designer", "Vinove Software & Services"],
    kind: Career
  },
  {
    from: 2009,
    to: 2011,
    title: "Learning to code, then a fall",
    description:
      "Taught myself jQuery and JavaScript, which landed me a role building a BI product. Then in 2011 a health problem I never imagined knocked my career and life off course. It was also where my spiritual journey began.",
    tags: ["Treystaa", "JavaScript", "jQuery", "3-month sabbatical", "Meditation"],
    kind: Career
  },
  {
    from: 2014,
    title: "A new chapter at Sapient",
    description: "Recovered against the odds and joined Sapient, building with Backbone.js, React, Angular and AEM.",
    tags: ["Sapient", "Backbone.js", "React & Angular", "AEM", "Fitness"],
    kind: Career
  },
  {
    from: 2018,
    title: "Two become one",
    description: "Marriage helped me grow further and stronger.",
    tags: ["Wedding", "Euro trip", "Bangalore"],
    kind: Life
  },
  {
    from: 2019,
    title: "Stepping up to lead",
    description: "Joined TEKsystems, then moved to Epsilon six months later as a Tech Lead.",
    tags: ["TEKsystems", "Epsilon", "Tech Lead"],
    kind: Career
  },
  {
    from: 2021,
    title: "From services to product",
    description:
      "Joined Novo to move from services into product, back to hands-on engineering. I also started living my passion for photography.",
    tags: ["Novo", "FinTech", "Product", "Photography"],
    kind: Career
  },
  {
    from: 2022,
    to: 2024,
    title: "Fatherhood, and a brand of my own",
    description:
      "An angel came into my life: my daughter. Two years later I started building my personal brand, beginning with this website.",
    tags: ["Fatherhood", "Blessed", "Personal brand", "Next.js"],
    kind: Life
  },
  {
    from: 2025,
    title: "Melbourne, with two bags",
    description:
      "Moved to Australia with my whole life packed into two bags and started over in Melbourne, where I joined Banxa. Along the way I found the PUREST principles I build by.",
    tags: ["Melbourne", "Australia", "Banxa", "PUREST"],
    kind: Career
  },
  {
    from: 2026,
    title: "Wounded, but stronger",
    description:
      "The hardest year so far. I lost my father, my health took a hit and my wife was injured. I came back stronger.",
    tags: ["Loss", "Resilience", "Stronger"],
    kind: Life
  }
];
