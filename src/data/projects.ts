import type { Project } from "../types/project";
import hrconnectImg from "../assets/hrconnectsbm.jpg";
import dotserveImg from "../assets/dotservehom2.jpg";
import kioskcoffee from "../assets/kioskcoffee.png";

export const projects: Project[] = [
  {
    slug: "hrconnect",
    title: "HRConnect",
    summary:
      "A payroll and HR management system for managing employees, salaries and statutory tax deductions.",
    role: "Full-stack developer, Singular Systems learnership",
    stack: ["ASP.NET Core", "C#", "React", "SQL Server", "xUnit"],
    highlights: [
      "Built a salary benchmarking feature end-to-end: .NET API (models, DTOs, repository, service, controller) and a React dashboard with salary range charts, matching the Figma designs exactly",
      "Adapted the feature mid-build when the PM changed benchmarking from job grade to position title, and still delivered on time",
      "Implemented monthly tax deduction snapshots covering SARS PAYE, UIF, SDL, pension and medical tax credits",
      "Built a tax upload tool so finance staff could update tax rules themselves, with xUnit/Moq tests throughout",
    ],
    featured: true,
    confidential: true,
    image: hrconnectImg,
    imageAlt:
      "HRConnect salary benchmarking dashboard showing salary ranges by position",
  },
  {
    slug: "dotserve",
    title: "dotServe",
    summary:
      "An on-demand services marketplace where customers request jobs like plumbing and nearby providers send offers, with a mobile app and an admin platform.",
    role: "Junior developer, Devscience",
    stack: ["React Native", "Expo", "TypeScript", "Laravel", "PHP"],
    highlights: [
      "Developed a feature for the DotServe mobile application which allowed users to view their service requests and bookings.",
    ],
    featured: true,
    confidential: true,
    image: dotserveImg,
    imageAlt:
      "Dotserve service proider home screen showing schedule, amount in wallet, ratings, and active job",
  },
  {
    slug: "coffee-kiosk",
    title: "Coffee Kiosk",
    summary:
      "A self-service coffee ordering web app with a customer menu, cart and checkout, plus an admin dashboard for managing products and viewing sales analytics.",
    role: "Solo developer, personal project",
    stack: ["Python", "Flask", "SQLite"],
    highlights: [
      "Built the full customer ordering flow: browse menu, add to cart, and check out",
      "Created an admin area where staff can add and remove products without touching code",
      "Built an analytics page so the admin can track sales and popular items",
      "Designed and built the whole app solo, from database to UI",
    ],
    links: {
      live: "https://brigidan.github.io/kiosk-python/index.html",
      github: "https://github.com/BrigidAn/kiosk-python.git",
    },
    featured: true,
    confidential: false,
    image: kioskcoffee,
    imageAlt: "Self-service kiosk showing products customer can order",
  },
];
