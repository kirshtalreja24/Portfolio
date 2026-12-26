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
      "My final-year project. You give it samples of your writing and a stroke-level diffusion model picks up the style, then turns typed text into pages that look like yours. It runs on the web and on phones over one FastAPI backend.",
    stack: ["Python", "PyTorch", "FastAPI", "React", "React Native", "Supabase"],
    link: "https://github.com/kirshtalreja24/InkMimmic",
  },
  {
    id: "urdu-compiler",
    title: "Urdu Compiler",
    kind: "A language in Roman Urdu",
    description:
      "A small language where Agar means if, JabTak means while and Dikhao prints. I wrote all six stages of the compiler behind it, from reading the first character to running the optimised program.",
    stack: ["Python", "Streamlit"],
    link: "https://github.com/kirshtalreja24/urdu-compiler",
  },
  {
    id: "cgan-recommender",
    title: "CGAN Recommender",
    kind: "Film ratings",
    description:
      "A conditional GAN trained on MovieLens 100K. The generator guesses the ratings a user hasn't given and the discriminator tries to catch it out. New users rate a few films first, so nobody starts cold.",
    stack: ["Python", "PyTorch", "Streamlit"],
    link: "https://github.com/kirshtalreja24/cgan-based-movie-recommender-system",
  },
  {
    id: "retinal-cgan",
    title: "Retinal CGAN",
    kind: "Medical imaging",
    description:
      "Severe diabetic retinopathy is rare in training data, so graders learn it badly. This class-conditional GAN generates retinal fundus images for the under-represented grades of the APTOS 2019 set.",
    stack: ["Python", "Jupyter"],
    link: "https://github.com/kirshtalreja24/retinal-cgan-dr",
  },
  {
    id: "wanderlust",
    title: "WanderLust",
    kind: "Travel listings",
    description:
      "A full-stack travel app on MongoDB, Express and Node. Listings carry Cloudinary photos and Mapbox maps, Passport.js handles sign-in, and every action checks who's asking.",
    stack: ["Node.js", "Express", "MongoDB", "EJS", "Passport.js"],
    link: "https://github.com/kirshtalreja24/WANDERLUST",
  },
];
