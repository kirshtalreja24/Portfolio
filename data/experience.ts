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
      "I build chatbots that look it up before they answer. They search a custom knowledge base first (that's the RAG part), and I wire them into full-stack web apps.",
  },
  {
    company: "Bridge of Hopes",
    title: "AI Intern",
    dates: "July to September 2026",
    summary:
      "Adaptive learning for children with special needs, at The Bridge of Hopes Research Lab. I read the papers, designed the pipelines and trained models small enough to run on a phone.",
  },
  {
    company: ".dot",
    title: "Software Engineering Intern",
    dates: "June to August 2026",
    summary:
      "One product, every layer. I worked on InkMimic from the handwriting model, through the APIs, to the web and mobile apps people open.",
  },
];
