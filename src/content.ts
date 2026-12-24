import type { ComponentType } from "preact";
import { Hospital, House, Ship } from "./sketch/doodles";

type Project = {
  title: string;
  where: string;
  summary: string;
  /** Shown when someone opens the project. */
  details: string[];
  tools: string;
};

type Topic = {
  id: string;
  title: string;
  Doodle: ComponentType;
  projects: Project[];
};

type Job = {
  company: string;
  role: string;
  dates: string;
};

export const topics: Topic[] = [
  {
    id: "houses",
    title: "Houses",
    Doodle: House,
    projects: [
      {
        title: "Faster pages for big portfolios",
        where: "Hemlane, 2026",
        summary: "I rewrote slow database queries so pages load quickly for people with a lot of properties.",
        details: [
          "Hemlane is property management software. Some people use it for a couple of rentals and some have a huge portfolio, and the same page has to work for both.",
          "I built a large fake portfolio to test against so I had before and after numbers. Then I went query by query: subqueries instead of big joins, UNIONs instead of ORs, and indexes where they were missing.",
        ],
        tools: "PostgreSQL, Rails, GraphQL, Datadog",
      },
      {
        title: "Trust accounting and eviction notices",
        where: "Hemlane, 2026",
        summary: "I build customer-facing screens for payments, ledgers and legal notices.",
        details: [
          "On the accounting side, that's been owner and manager ledgers, payment requests and payouts.",
          "Eviction rules depend on where the property is, so the notices do too. You can fill one out and sign it in the app.",
        ],
        tools: "React, TypeScript, Rails, GraphQL",
      },
    ],
  },
  {
    id: "ships",
    title: "Ships",
    Doodle: Ship,
    projects: [
      {
        title: "Boil-off gas optimization",
        where: "Danelec, 2023 to 2026",
        summary: "I led the work to turn a Jupyter notebook into a web app for planning natural gas voyages.",
        details: [
          "Ships that carry liquefied natural gas lose a bit of it along the way as it warms up. We had a simulation for planning around that, but clients couldn't run it themselves.",
          "In the app, you set up a voyage, run it, and see when you'd arrive and what condition the cargo would be in. I did all of the front end.",
        ],
        tools: "React, TypeScript, Go, Python",
      },
      {
        title: "Carbon rating forecast",
        where: "Nautilus Labs, 2022",
        summary: "I built a tool that predicts the carbon rating a ship will get at the end of the year.",
        details: [
          "Big ships are rated from A to E every year. The tool takes what a ship has done so far and projects the rest of the year. You can change the speed, the days in port or the grade you're aiming for and see what happens.",
          "I was the only engineer on it and worked with data science, a product manager and a designer.",
        ],
        tools: "React, TypeScript, Python, PostgreSQL",
      },
      {
        title: "Loading data from several places",
        where: "Nautilus Labs, 2022",
        summary: "I got a page to stop waiting on its slowest data source.",
        details: [
          "I split one big load into separate requests, showed whatever came back first, and lined up the rest in the front end as it arrived.",
        ],
        tools: "React, TypeScript, Redis",
      },
    ],
  },
  {
    id: "hospitals",
    title: "Hospitals",
    Doodle: Hospital,
    projects: [
      {
        title: "Staff scheduling for healthcare",
        where: "LastMinute, side project, 2024 to 2025",
        summary: "I was the part-time founding engineer and rebuilt the product on a new stack.",
        details: [
          "LastMinute was built to show managers where they were short on staff and let them ask other teams for help.",
          "I set up AWS from scratch and built the first version of the main features, then handed them to a small team of contractors.",
        ],
        tools: "Next.js, Express, TypeScript, PostgreSQL, AWS",
      },
    ],
  },
];

export const jobs: Job[] = [
  { company: "Hemlane", role: "Senior software engineer", dates: "Mar. 2026 to now" },
  { company: "Danelec", role: "Tech lead, then team lead", dates: "Dec. 2023 to Mar. 2026" },
  {
    company: "Nautilus Labs",
    role: "Software engineer, then senior software engineer",
    dates: "Oct. 2021 to 2023",
  },
  {
    company: "Avanade",
    role: "Front-end developer, then learning and development",
    dates: "2017 to 2021",
  },
  {
    company: "University of Michigan",
    role: "B.S. in Computer Science",
    dates: "Finished Apr. 2017",
  },
];
