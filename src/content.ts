import type { ComponentType } from "preact";
import {
  GradeChart,
  Hospital,
  House,
  NotebookToApp,
  PuzzlePieces,
  Schedule,
  Ship,
  SignedNotice,
  Stopwatch,
} from "./sketch/doodles";

type Project = {
  title: string;
  where: string;
  text: string[];
  tools: string;
  Doodle: ComponentType;
};

type Topic = {
  id: string;
  title: string;
  Doodle: ComponentType;
  projects: Project[];
};

type Job = {
  company: string;
  dates: string;
  role: string;
  text: string;
};

export const topics: Topic[] = [
  {
    id: "houses",
    title: "Houses",
    Doodle: House,
    projects: [
      {
        title: "Making big pages load fast",
        where: "Hemlane, 2026",
        text: [
          "Hemlane is property management software. Some people use it for a couple of rentals and some have a huge portfolio, and the same page has to work for both.",
          "I built a giant fake portfolio to test against so I had real before and after numbers. Then I went query by query: subqueries instead of big joins, UNIONs instead of ORs, and indexes where they were missing.",
        ],
        tools: "PostgreSQL, Rails, GraphQL, Datadog",
        Doodle: Stopwatch,
      },
      {
        title: "Ledgers, payments and notices",
        where: "Hemlane, 2026",
        text: [
          "I also build the stuff people click on. I've done a lot of the trust accounting screens, like ledgers, payment requests and payouts.",
          "I worked on eviction notices too. The rules depend on where the property is, so the notice does too, and you can sign it in the app.",
        ],
        tools: "React, TypeScript, Rails, GraphQL",
        Doodle: SignedNotice,
      },
    ],
  },
  {
    id: "ships",
    title: "Ships",
    Doodle: Ship,
    projects: [
      {
        title: "Boil-off gas optimization (whew)",
        where: "Danelec, 2023 to 2026",
        text: [
          "Ships that carry liquefied natural gas lose a bit of it along the way as it warms up. We had a simulation for planning around that, but it lived in a Jupyter notebook.",
          "I led the work to turn it into a web app that clients could use themselves. You set up a voyage, run it, and see when you'd arrive and what shape the cargo would be in. The front end was just me.",
        ],
        tools: "React, TypeScript, Go, Python",
        Doodle: NotebookToApp,
      },
      {
        title: "What grade will this ship get?",
        where: "Nautilus Labs, 2022",
        text: [
          "Big ships get a carbon rating every year, from A to E. I built a tool that looks at what a ship has done so far and works out where it'll end up in December.",
          "You can change the speed, the days in port or the grade you're aiming for and see what happens. I was the only engineer on it and worked with data science, a product manager and a designer.",
        ],
        tools: "React, TypeScript, Python, PostgreSQL",
        Doodle: GradeChart,
      },
      {
        title: "Not waiting on the slowest thing",
        where: "Nautilus Labs, 2022",
        text: [
          "One page needed data from a few places, and some of them were a lot slower than others. I split it into separate requests, showed whatever came back first, and lined up the rest in the front end as it showed up.",
        ],
        tools: "React, TypeScript, Redis",
        Doodle: PuzzlePieces,
      },
    ],
  },
  {
    id: "hospitals",
    title: "Hospitals",
    Doodle: Hospital,
    projects: [
      {
        title: "Who's working Tuesday?",
        where: "LastMinute, side project, started 2024",
        text: [
          "LastMinute is scheduling software for healthcare staff. It shows managers where they're short and lets them ask other teams for help.",
          "I was the founding engineer, part-time. I rebuilt the whole thing on a new stack, set up AWS from scratch, and built the first version of the main features before handing them to a small team of contractors.",
        ],
        tools: "Next.js, Express, TypeScript, PostgreSQL, AWS",
        Doodle: Schedule,
      },
    ],
  },
];

export const jobs: Job[] = [
  {
    company: "Hemlane",
    dates: "Mar. 2026 to now",
    role: "Software engineer",
    text: "Full-stack. Performance, payments and eviction notices.",
  },
  {
    company: "Danelec",
    dates: "Dec. 2023 to Mar. 2026",
    role: "Tech lead for front-end, then team lead for US Cloud",
    text: "I managed a small engineering team and still spent most of my time writing code.",
  },
  {
    company: "Nautilus Labs",
    dates: "Oct. 2021 to Nov. 2023",
    role: "Software engineer II, then senior software engineer",
    text: "Full-stack work on emissions and voyage planning for ships.",
  },
  {
    company: "Avanade",
    dates: "2017 to 2021",
    role: "Started in IT support, moved to front-end, ended up teaching",
    text: "I built web apps for clients, got really into accessibility and testing, and helped run the 4-week onboarding for new hires.",
  },
  {
    company: "University of Michigan",
    dates: "Finished Apr. 2017",
    role: "B.S. in Computer Science",
    text: "",
  },
];
