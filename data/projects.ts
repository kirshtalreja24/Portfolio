export interface Project {
  /** Used as the row's anchor. */
  id: string;
  title: string;
  kind: string;
  description: string;
  stack: string[];
  link: string;
}

export const projects: Project[] = [
  {
    id: "inkmimic",
    title: "InkMimic",
    kind: "Handwriting, final-year project",
    description:
      "Learns a person's handwriting from a sample and writes new text in it. A stroke-level diffusion model does the writing; a FastAPI backend serves it to web and mobile apps that render assignment-length pages.",
    stack: ["Python", "PyTorch", "TensorFlow", "FastAPI", "React", "React Native", "Supabase"],
    link: "https://github.com/kirshtalreja24",
  },
  {
    id: "urdu-compiler",
    title: "Urdu Compiler",
    kind: "A language in Roman Urdu",
    description:
      "A small programming language with Roman Urdu keywords like Agar, Warna and JabTak, and all six compiler phases behind it: from a hand-written lexer and recursive descent parser to optimized three-address code that runs.",
    stack: ["Python", "Streamlit"],
    link: "https://github.com/kirshtalreja24/urdu-compiler",
  },
  {
    id: "cgan-recommender",
    title: "CGAN Recommender",
    kind: "Film ratings",
    description:
      "A conditional GAN trained on MovieLens 100K that predicts how you'd rate films you haven't seen. New viewers rate a few titles first, so it works without any history.",
    stack: ["Python", "PyTorch", "Streamlit"],
    link: "https://github.com/kirshtalreja24/cgan-based-movie-recommender-system",
  },
  {
    id: "retinal-cgan",
    title: "Retinal CGAN",
    kind: "Medical imaging",
    description:
      "Generates synthetic retinal scans by diabetic retinopathy grade, to test whether they help a classifier on rare cases. The images beat a VAE baseline on FID, 63.7 to 119.2, but classical augmentation still graded better. Built with Manmohan.",
    stack: ["Python", "PyTorch", "ResNet-18", "APTOS 2019"],
    link: "https://github.com/kirshtalreja24/retinal-cgan-dr",
  },
  {
    id: "wanderlust",
    title: "WanderLust",
    kind: "Travel listings",
    description:
      "A full-stack travel app where people post and manage listings, with role-based access, Cloudinary image uploads, Mapbox maps and Passport.js sign-in.",
    stack: ["Node.js", "Express", "MongoDB", "EJS"],
    link: "https://github.com/kirshtalreja24/WANDERLUST",
  },
];
