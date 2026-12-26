export interface Project {
  /** Picks the project's flyer and demo. */
  id: string;
  title: string;
  /** One line for the flyer. */
  tagline: string;
  description: string;
  stack: string[];
  link: string;
}

export const projects: Project[] = [
  {
    id: "inkmimic",
    title: "InkMimic",
    tagline: "Learns your handwriting",
    description:
      "My final-year project. You give it samples of your writing and a stroke-level diffusion model picks up the style, then turns typed text into pages that look like yours. It runs on the web and on phones over one FastAPI backend.",
    stack: ["Python", "PyTorch", "FastAPI", "React", "React Native", "Supabase"],
    link: "https://github.com/kirshtalreja24/InkMimmic",
  },
  {
    id: "urdu-compiler",
    title: "Urdu Compiler",
    tagline: "Code in Roman Urdu",
    description:
      "A small language where Agar means if, JabTak means while and Dikhao prints. I wrote all six stages of the compiler behind it, from reading the first character to running the optimised program.",
    stack: ["Python", "Streamlit"],
    link: "https://github.com/kirshtalreja24/urdu-compiler",
  },
  {
    id: "cgan-recommender",
    title: "CGAN Recommender",
    tagline: "Two networks, one argument",
    description:
      "A conditional GAN trained on MovieLens 100K. The generator guesses the ratings a user hasn't given and the discriminator tries to catch it out. New users rate a few films first, so nobody starts cold.",
    stack: ["Python", "PyTorch", "Streamlit"],
    link: "https://github.com/kirshtalreja24/cgan-based-movie-recommender-system",
  },
  {
    id: "retinal-cgan",
    title: "Retinal CGAN",
    tagline: "Fake eyes, for real medicine",
    description:
      "Severe diabetic retinopathy is rare in training data, so graders learn it badly. This class-conditional GAN generates retinal fundus images for the under-represented grades of the APTOS 2019 set.",
    stack: ["Python", "Jupyter"],
    link: "https://github.com/kirshtalreja24/retinal-cgan-dr",
  },
  {
    id: "wanderlust",
    title: "WanderLust",
    tagline: "You travel. I check your permissions.",
    description:
      "A full-stack travel app on MongoDB, Express and Node. Listings carry Cloudinary photos and Mapbox maps, Passport.js handles sign-in, and every action checks who's asking.",
    stack: ["Node.js", "Express", "MongoDB", "EJS", "Passport.js"],
    link: "https://github.com/kirshtalreja24/WANDERLUST",
  },
];
