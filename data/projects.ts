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
    tagline: "Forges your handwriting, politely",
    description:
      "Photograph a page of your writing, type an essay, and get the essay back in your hand. A diffusion model draws it stroke by stroke, the way a pen would, then lays it out over full pages. It's my final-year project, with a web app and a phone app sharing one FastAPI backend.",
    stack: ["Python", "PyTorch", "FastAPI", "React", "React Native", "Supabase"],
    link: "https://github.com/kirshtalreja24/InkMimmic",
  },
  {
    id: "urdu-compiler",
    title: "Urdu Compiler",
    tagline: "If, while and print, in Roman Urdu",
    description:
      "What if your first language was the programming language? Here Agar means if, JabTak means while and Dikhao prints. I built all six stages by hand in Python: it reads the code, checks the types, folds away sums it can do early, then runs what's left.",
    stack: ["Python", "Streamlit"],
    link: "https://github.com/kirshtalreja24/urdu-compiler",
  },
  {
    id: "cgan-recommender",
    title: "CGAN Recommender",
    tagline: "Two networks, one argument",
    description:
      "Two neural networks argue about your taste in films. One proposes something you might like, the other calls out the fakes, and both improve until the picks look real. Trained on MovieLens 100K. New here? Rate a few films first and it learns you too.",
    stack: ["Python", "PyTorch", "Streamlit"],
    link: "https://github.com/kirshtalreja24/cgan-based-movie-recommender-system",
  },
  {
    id: "retinal-cgan",
    title: "Retinal CGAN",
    tagline: "Fake eyes, for real medicine",
    description:
      "The worst grades of diabetic eye disease are the ones with the fewest photos to learn from. So two of us trained a GAN to draw more. Its images were better and more varied than our VAE baseline's, but they didn't make the grading model any better. We put that in the report too.",
    stack: ["Python", "Jupyter"],
    link: "https://github.com/kirshtalreja24/retinal-cgan-dr",
  },
  {
    id: "wanderlust",
    title: "WanderLust",
    tagline: "You travel. I check your permissions.",
    description:
      "Post a place, pin it on a map, and trust that no stranger can edit it. A full-stack travel app where every request has to prove who sent it. Passport.js handles sign-in, Mapbox the maps and Cloudinary the photos, all in a tidy MVC codebase.",
    stack: ["Node.js", "Express", "MongoDB", "EJS", "Passport.js"],
    link: "https://github.com/kirshtalreja24/WANDERLUST",
  },
];
