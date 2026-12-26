import ContactForm from "@/components/ContactForm";
import Figures from "@/components/Figures";
import HeroWeb from "@/components/HeroWeb";
import Portrait from "@/components/Portrait";
import Rule from "@/components/Rule";
import Skills from "@/components/Skills";
import Spider from "@/components/Spider";
import Work from "@/components/Work";
import { experience } from "@/data/experience";
import { CORNER_BOX, cornerWeb, drawWeb } from "@/lib/web";

const NAV = ["Work", "Skills", "Experience", "Contact"];

const CONTACT_LINKS = [
  { label: "kirshtalreja409@gmail.com", href: "mailto:kirshtalreja409@gmail.com" },
  { label: "GitHub", href: "https://github.com/kirshtalreja24" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/kirsh-talreja-194a77293/" },
  { label: "Instagram", href: "https://www.instagram.com/unplanned.pixels/" },
];

export default function Home() {
  return (
    <div id="top" className="relative overflow-x-clip [overflow-anchor:none]">
      <Spider />

      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between py-4 pl-5 pr-[3.625rem] md:py-[1.05vw] md:pl-[3.2vw] md:pr-[11vw]">
        <a href="#top" className="hidden font-medium md:block">
          Kirsh Talreja
        </a>
        <nav aria-label="Main" className="-mx-1 w-full md:mr-[0.2vw] md:w-auto">
          <ul className="flex justify-between md:justify-start">
            {NAV.map((label) => (
              <li key={label}>
                <a
                  href={`#${label.toLowerCase()}`}
                  className="block bg-paper px-1 py-2 underline decoration-transparent decoration-1 underline-offset-[0.3em] transition-colors hover:decoration-ink md:px-[1.3vw]"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main>
        <section className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden px-5 pb-10 pt-[min(112vw,100svh-19.75rem)] md:px-[3.2vw] md:pb-[4.1vw] md:pt-24">
          {/* Centred on the spare height, so the web fills tall and short screens alike. */}
          <HeroWeb className="pointer-events-none absolute right-[-42vw] top-[calc((100svh-190vw)*0.4)] w-[202.5vw] max-w-none overflow-visible md:right-0 md:top-[calc((100svh-52.8vw)*0.43)] md:w-full" />
          <h1 className="relative -ml-[0.03em] text-name font-medium tracking-[-0.05em]">
            Kirsh
            <br />
            Talreja
          </h1>
          <p className="relative mt-5 max-w-[20em] text-lead md:mt-[2.15vw]">
            I train AI models, then build the apps that put them in people&apos;s hands.
          </p>
          <p className="relative mt-5 flex gap-7 md:mt-[1.6vw]">
            <a href="#work" className="link">
              See the work
            </a>
            <a href="/assets/resume.pdf" className="link">
              Résumé (PDF)
            </a>
          </p>
        </section>

        <div className="band mt-20 md:mt-[4.8vw]">
          <Figures />
        </div>

        <section aria-labelledby="about" className="band mt-28 md:mt-[13.2vw]">
          <div className="md:col-start-2">
            <div className="grid gap-10 md:grid-cols-[23.4vw_1fr] md:gap-[8.75vw]">
              <Portrait className="w-full max-w-[21rem] md:max-w-none" />
              <div className="max-w-[36em] space-y-[1.05em]">
                <p>
                  I&apos;m a final-year Computer Science student at FAST-NUCES. I like the full length of a thing: the
                  messy data at one end, the person tapping the screen at the other.
                </p>
                <p>Six Dean&apos;s List semesters so far, graduating June 2027.</p>
                <p className="text-soft">
                  Away from the code I&apos;ve been Media Manager, Web Developer and Marketing Lead for university
                  societies, and I still edit in Photoshop, Illustrator, DaVinci Resolve and CapCut.
                </p>
              </div>
            </div>
            <h2 id="about" className="-ml-[0.04em] mt-12 text-about tracking-[-0.055em] md:mt-[4.2vw]">
              about
            </h2>
          </div>
        </section>

        <section id="work" className="band mt-28 scroll-mt-10 md:mt-[13.5vw]">
          <h2 className="mb-4 font-medium">Work</h2>
          <Work />
        </section>

        <section id="skills" className="band mt-24 scroll-mt-10 md:mt-[7.4vw]">
          <div className="mb-6">
            <h2 className="font-medium">Skills</h2>
            <p className="text-small text-faint">Bold is advanced, light is proficient.</p>
          </div>
          <Skills />
        </section>

        <section id="experience" className="band mt-24 scroll-mt-10 md:mt-[13vw]">
          <h2 className="mb-4 font-medium">Experience</h2>
          <div>
            <Rule />
            <ul>
              {experience.map((role) => (
                <li key={role.company}>
                  <div className="grid gap-x-8 gap-y-4 py-6 md:grid-cols-[1.285fr_1fr] md:gap-0 md:pb-[1.95vw] md:pt-[2vw]">
                    <div>
                      <h3 className="text-title font-medium tracking-[-0.03em]">{role.company}</h3>
                      <p className="mt-1">{role.title}</p>
                    </div>
                    <div>
                      <p>{role.dates}</p>
                      <p className="mt-1 text-soft">{role.summary}</p>
                    </div>
                  </div>
                  <Rule />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="contact" className="band relative z-[1] mt-28 scroll-mt-10 md:mt-[16vw]">
          <h2 className="mb-4 font-medium">Contact</h2>
          <div className="text-contact font-medium tracking-[-0.045em]">
            <details className="group">
              <summary className="w-fit text-ghost transition-colors duration-300 hover:text-ink group-open:text-ink">
                Drop me a line
              </summary>
              <ContactForm />
            </details>
            <ul>
              {CONTACT_LINKS.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition-colors duration-300 hover:text-widow">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="relative mt-24 pt-[60vw] text-small text-soft md:mt-0 md:pt-[11.6vw]">
        <svg
          viewBox={`0 0 ${CORNER_BOX.width} ${CORNER_BOX.height}`}
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-[70vw] text-ink md:bottom-[1vw] md:w-[29.2vw]"
        >
          <path d={drawWeb(cornerWeb())} fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
        </svg>
        <div className="band relative pb-6 md:pb-[3.6vw]">
          <div className="flex justify-end gap-6 md:col-start-2 md:justify-between">
            <p className="bg-paper px-1 md:px-0">© 2026 Kirsh Talreja</p>
            <a href="#top" className="link bg-paper px-1 decoration-transparent md:px-0 hover:decoration-current">
              Climb back up
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
