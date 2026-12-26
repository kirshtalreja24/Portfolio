export interface Role {
  company: string;
  title: string;
  dates: string;
  summary: string;
}

export const experience: Role[] = [
  {
    company: "CrescentCare",
    title: "AI Fellow",
    dates: "November 2026 to now",
    summary:
      "Built RAG chatbots that answer from real documents, and worked on the full-stack systems around them.",
  },
  {
    company: "Bridge of Hopes",
    title: "AI Intern",
    dates: "July to September 2026",
    summary:
      "At The Bridge of Hopes Research Lab. Built adaptive learning systems for children with special needs, and models light enough to run on a phone.",
  },
  {
    company: ".dot",
    title: "Software Engineering Intern",
    dates: "June to August 2026",
    summary:
      "Worked on InkMimic across the whole stack: the ML pipeline, the backend APIs, and the web and mobile apps.",
  },
];
