import Badges, { BadgeKey } from "@/components/Badges";
import ContactForm from "@/components/ContactForm";
import CutOut from "@/components/CutOut";
import Headline from "@/components/Headline";
import Photo from "@/components/Photo";
import Reveals from "@/components/Reveals";
import Spider from "@/components/Spider";
import Stubs from "@/components/Stubs";
import Work from "@/components/Work";
import { experience } from "@/data/experience";
import { STAR, scratchWeb } from "@/lib/zine";

const NAV = [
  { id: "work", tilt: "rotate-1" },
  { id: "skills", tilt: "-rotate-[1.4deg] max-md:hidden" },
  { id: "experience", tilt: "rotate-[.8deg] max-md:hidden" },
  { id: "contact", tilt: "-rotate-[.7deg]" },
];

const GIG_TILTS = ["-rotate-1", "rotate-[.7deg]", "-rotate-[.6deg]"];

/** Two torn sheets behind a section: the lower one shows as a ragged edge. */
function Torn({ under, over, className = "inset-x-0 inset-y-[9px]" }: { under: string; over: string; className?: string }) {
  return (
    <>
      <div aria-hidden="true" className={`absolute inset-0 ${under}`} />
      <div aria-hidden="true" className={`absolute ${className} ${over}`} />
    </>
  );
}

export default function Home() {
  return (
    // Reveals marks this element as loading before React takes over.
    <div id="top" suppressHydrationWarning className="paper relative overflow-x-clip">
      <Reveals />
      <Spider />

      <main>
        <section aria-label="Introduction" className="hero relative min-h-[calc(100svh+46px)] overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute left-[42%] top-[-50px] h-[calc(100%-20px)] w-[64%] rotate-[2.4deg] tall:left-[-6%] tall:top-[264px] tall:h-[calc(100%-320px)] tall:w-[112%]"
          >
            <Torn under="paper-white torn-1" over="paper-black torn-2" />
            <svg
              viewBox="0 0 920 860"
              preserveAspectRatio="xMidYMid slice"
              className="torn-2 absolute inset-x-0 top-[9px] h-full w-full"
            >
              <g fill="none" stroke="#fff" strokeWidth="2.1">
                {[0, 1, 2].map((take) => (
                  <path key={take} className="boil" d={scratchWeb(take)} />
                ))}
              </g>
            </svg>
          </div>
          <Photo />
          <div
            aria-hidden="true"
            className="burst absolute right-[7.5%] top-[calc(108*var(--u))] flex h-[calc(168*var(--u))] w-[calc(168*var(--u))] rotate-[13deg] items-center justify-center text-center font-marker text-[calc(27*var(--u))] leading-none tall:right-1.5 tall:top-[290px] tall:h-28 tall:w-28 tall:text-[19px] max-[380px]:!h-20 max-[380px]:!w-20 max-[380px]:!text-[13px]"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
              <path d={STAR} fill="#f3fb3c" stroke="#0e0e0e" strokeWidth="1.6" />
            </svg>
            <span className="relative">
              class
              <br />
              of 2027
            </span>
          </div>
          <div aria-hidden="true" className="scan" />

          <header className="pad relative z-[3] flex flex-wrap justify-between gap-2.5 pt-5">
            <a className="dymo -rotate-1" href="#top">
              KIRSH TALREJA
            </a>
            <nav aria-label="Main" className="flex gap-2">
              {NAV.map(({ id, tilt }) => (
                <a key={id} className={`dymo uppercase ${tilt}`} href={`#${id}`}>
                  {id}
                </a>
              ))}
            </nav>
          </header>

          {/* Clicks fall through to the phone in the photo, except on the letters and links. */}
          <div className="intro-words pad pointer-events-none relative z-[2] pt-[calc(70*var(--u))] short:pt-3 tall:static tall:pt-6 [&_.letter]:pointer-events-auto [&_a]:pointer-events-auto">
            <h1 aria-label="Kirsh Talreja" className="relative z-[2] text-[max(min(58px,(100vw-40px)/6.1),min(9.2vw,168*var(--u)))] tall:text-[max(min(58px,(100vw-40px)/6.1),11.4vw)]">
              <CutOut word="kirsh" />
              <CutOut word="talreja" className="ml-[.2em] mt-[.06em] !gap-[.03em] tall:ml-0" />
            </h1>
            <p
              aria-hidden="true"
              className="ml-2.5 mt-3.5 w-fit -rotate-2 font-marker text-[19px] leading-none tall:hidden short:hidden"
            >
              go on, move the letters. the phone works too
            </p>
            <div className="relative mt-[calc(30*var(--u))] flex max-w-[min(520px,50vw)] flex-col short:mt-2 short:!gap-2 tall:max-w-[520px] gap-4 tall:absolute tall:inset-x-4 tall:bottom-[62px] tall:z-[2] tall:mt-0">
              <p className="strip -rotate-1 tall:text-base tall:leading-[1.95] short:!text-sm short:!leading-[1.9] max-[380px]:!text-sm">
                <span>
                  AI and full-stack engineer in Karachi. I train the model, then build the app you hold in your hand.
                </span>
              </p>
              <div className="flex flex-wrap gap-2.5">
                <a className="dymo tall:text-[15px] max-[380px]:!px-2 max-[380px]:!text-xs" href="#work">
                  SEE THE WORK
                </a>
                <a className="dymo dymo-off tall:text-[15px] max-[380px]:!px-2 max-[380px]:!text-xs" href="/assets/resume.pdf" target="_blank" rel="noopener">
                  RÉSUMÉ (PDF)
                </a>
              </div>
            </div>
          </div>
        </section>

        <section aria-label="About" className="relative z-[1] -mt-[46px]">
          <Torn under="paper-white torn-3" over="paper-pink torn-1" className="inset-x-0 inset-y-2.5" />
          <div className="pad page relative py-[calc(80*var(--u))]">
            <Headline />
            <div className="mt-[calc(64*var(--u))] grid grid-cols-[minmax(0,6fr)_minmax(0,5fr)] gap-x-[60px] gap-y-9 max-md:grid-cols-[minmax(0,1fr)]">
              <p className="strip rotate-[.6deg]">
                <span>
                  I&apos;m Kirsh, a final-year Computer Science student at FAST-NUCES. Give me one end of a project and I
                  wander off to the other. I want to clean the ugly data, train the model on it, then watch someone use
                  the app without asking how it works.
                </span>
              </p>
              <p className="strip -rotate-1">
                <span>
                  Six Dean&apos;s List semesters on one side, a pile of posters and video edits on the other. I&apos;ve
                  been Media Manager, Web Developer and Marketing Lead for university societies, and I&apos;m as happy
                  in Photoshop, Illustrator, DaVinci Resolve or CapCut as I am in a terminal.
                </span>
              </p>
            </div>
          </div>
        </section>

        <section id="work" aria-label="Work" className="relative">
          <Work />
        </section>

        <section id="skills" aria-label="Skills" className="relative">
          <Torn under="paper-white torn-1" over="paper-black torn-3" />
          <div className="pad page relative py-[calc(74*var(--u))] text-white">
            <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
              <h2 className="font-anton text-[max(62px,min(9vw,calc(134*var(--u))))] uppercase leading-[.95]">Skills</h2>
              <BadgeKey />
            </div>
            <Badges />
          </div>
        </section>

        <section id="experience" aria-label="Experience" className="relative">
          <div className="pad page py-[calc(54*var(--u))]">
            <div className="relative mx-auto w-full max-w-[1040px] -rotate-[1.2deg] drop-shadow-[6px_8px_0_rgba(0,0,0,.28)]">
              <div className="paper-white scrap-2 px-16 pb-[calc(66*var(--u))] pt-[calc(58*var(--u))] max-md:px-6 max-md:py-11">
                <h2 className="text-[22px] leading-none">Set list, also known as experience</h2>
                <ul className="mt-[calc(40*var(--u))] flex flex-col gap-[calc(40*var(--u))]">
                  {experience.map(({ company, title, dates, summary }, i) => (
                    <li key={company} className="gig" data-reveal="gig">
                      <h3
                        className={`w-fit pr-[.15em] font-marker text-[max(40px,min(5.6vw,calc(78*var(--u))))] leading-none ${GIG_TILTS[i % 3]}`}
                      >
                        {company}
                      </h3>
                      <p className="mt-[calc(12*var(--u))] max-w-[54em]">
                        <span className="highlight">
                          {title}, {dates}.
                        </span>{" "}
                        {summary}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
              <span aria-hidden="true" className="tape -left-[34px] top-2 -rotate-[42deg]" />
              <span aria-hidden="true" className="tape -right-[34px] top-2.5 rotate-[42deg]" />
            </div>
          </div>
        </section>

        <section id="contact" aria-label="Contact" className="relative overflow-hidden">
          <div aria-hidden="true" className="absolute inset-x-0 -bottom-10 top-0">
            <Torn under="paper-white torn-2" over="paper-black torn-1" className="inset-x-0 bottom-0 top-[9px]" />
          </div>
          <div className="pad page relative py-[calc(70*var(--u))]">
            <div className="relative mx-auto w-full max-w-[1100px] rotate-1">
              <div className="flex max-md:flex-col">
                <div className="paper-yellow min-w-0 flex-1 pb-[calc(62*var(--u))] pl-[clamp(20px,4vw,56px)] pr-5 pt-[calc(76*var(--u))]">
                  <h2
                    aria-label="Drop me a line"
                    data-reveal="drop"
                    className="flex flex-col gap-[.1em] text-[max(46px,min(7vw,calc(104*var(--u))))]"
                  >
                    <CutOut word="dropMe" className="flex-wrap" />
                    <CutOut word="aLine" className="flex-wrap" />
                  </h2>
                  <p className="mt-[calc(32*var(--u))]">Got a role, a project or a strange idea? Tell me about it.</p>
                  <p className="mt-[calc(14*var(--u))] text-[clamp(15px,2.5vw,36px)] leading-[1.2] [overflow-wrap:anywhere]">
                    <a className="underline" href="mailto:kirshtalreja409@gmail.com">
                      kirshtalreja409@gmail.com
                    </a>
                  </p>
                  <p className="mt-3.5 -rotate-1 font-marker text-[22px] leading-[1.2]">
                    or tear one off, or fill in the postcard
                  </p>
                </div>
                <Stubs />
              </div>
              <span aria-hidden="true" className="tape tape-pink -top-4 left-[45%] -rotate-3" />
            </div>
          </div>
          <div className="pad page relative pb-[calc(36*var(--u))] pt-[calc(50*var(--u))]">
            <div className="m-auto w-full max-w-[1100px]">
              <ContactForm />
            </div>
            <footer className="flex flex-wrap justify-between gap-x-6 gap-y-3 pt-[calc(56*var(--u))] text-white">
              <span>© 2026 Kirsh Talreja. Photocopy freely.</span>
              <a href="#top" className="underline">
                Climb back up
              </a>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}
