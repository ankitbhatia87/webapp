import { MilestoneKind } from "./enum";
import { Chapter } from "./interface";

const { Career, Life } = MilestoneKind;

export const CHAPTERS: Chapter[] = [
  {
    id: "early-years",
    title: "The early years",
    period: "1987 – 2004",
    milestones: [
      {
        year: 1987,
        title: "Hello, world",
        description: "One fine afternoon in March, I arrived on this planet.",
        tags: ["20 March", "Delhi", "India"],
        kind: Life
      },
      {
        year: 1992,
        title: "A year ahead",
        description: "I started school a year early, because I was learning faster than the other kids.",
        tags: ["First standard", "Ahead of time"],
        kind: Life
      },
      {
        year: 1993,
        title: "The first storm",
        description: "My father survived a massive heart attack. It shook my world to the core.",
        tags: ["Devastated", "Lost", "Scattered"],
        kind: Life
      },
      {
        year: 2001,
        title: "Best student of the year",
        description: "Awarded best student in class 9.",
        tags: ["Motivated", "Disciplined"],
        kind: Life
      },
      {
        year: 2002,
        title: "Secondary school, done",
        description: "Completed secondary school.",
        tags: ["CBSE"],
        kind: Life
      },
      {
        year: 2003,
        title: "A team player",
        description:
          "Played for the school volleyball and cricket teams, and marched at the front of the school battalion.",
        tags: ["Zonal cricket champions", "2nd in marching battalion"],
        kind: Life
      },
      {
        year: 2004,
        title: "Dreaming of the stage",
        description: "Finished high school with a dream of becoming an actor.",
        tags: ["CBSE", "Acting"],
        kind: Life
      }
    ]
  },
  {
    id: "craft",
    title: "Finding my craft",
    period: "2008 – 2024",
    milestones: [
      {
        year: 2008,
        title: "My first job",
        description: "Graduated with a Bachelor of Science and started my career as a web designer.",
        tags: ["BSc", "Web Designer", "Vinove Software & Services"],
        kind: Career
      },
      {
        year: 2009,
        title: "Learning to code",
        description: "Taught myself jQuery and JavaScript, which landed me my next role building a BI product.",
        tags: ["Treystaa", "JavaScript", "jQuery", "Photoshop", "Flash"],
        kind: Career
      },
      {
        year: 2011,
        title: "Down, but not out",
        description:
          "A health problem I never imagined knocked my career and life off course. It was also where my spiritual journey began.",
        tags: ["3-month sabbatical", "Meditation", "Healing"],
        kind: Life
      },
      {
        year: 2014,
        title: "A new chapter at Sapient",
        description: "Recovered against the odds and joined Sapient, building with Backbone.js, React, Angular and AEM.",
        tags: ["Sapient", "Backbone.js", "React & Angular", "AEM", "Fitness"],
        kind: Career
      },
      {
        year: 2018,
        title: "Two become one",
        description: "Marriage helped me grow further and stronger.",
        tags: ["Wedding", "Euro trip", "Bangalore"],
        kind: Life
      },
      {
        year: 2019,
        title: "Stepping up to lead",
        description: "Joined TEKsystems, then moved to Epsilon six months later as a Tech Lead.",
        tags: ["TEKsystems", "Epsilon", "Tech Lead"],
        kind: Career
      },
      {
        year: 2021,
        title: "From services to product",
        description:
          "Joined Novo to move from services into product, back to hands-on engineering. I also started living my passion for photography.",
        tags: ["Novo", "FinTech", "Product", "Photography"],
        kind: Career
      },
      {
        year: 2022,
        title: "Fatherhood",
        description: "An angel came into my life: my daughter.",
        tags: ["Blessed", "Lucky charm"],
        kind: Life
      },
      {
        year: 2024,
        title: "Building my brand",
        description: "Started building my personal brand, beginning with this website.",
        tags: ["Personal brand", "Next.js"],
        kind: Career
      }
    ]
  },
  {
    id: "fresh-start",
    title: "A fresh start",
    period: "2025 – today",
    milestones: [
      {
        year: 2025,
        title: "Melbourne, with two bags",
        description:
          "Moved to Australia with my whole life packed into two bags and started over in Melbourne. Along the way I found the PUREST principles I build by.",
        tags: ["Melbourne", "Australia", "PUREST"],
        kind: Career
      },
      {
        year: 2026,
        title: "Wounded, but stronger",
        description:
          "The hardest year so far. I lost my father, my health took a hit and my wife was injured. I came back stronger.",
        tags: ["Loss", "Resilience", "Stronger"],
        kind: Life
      }
    ]
  }
];
