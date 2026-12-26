import React from 'react';
import { BENCHMARK_URL, FILM_URL, PAPER_URL } from '../siteLinks';
import { Button } from './Button';
import { Reveal } from './Reveal';

// Numbers and their limits come from the paper (PAPER_URL): 16 tasks, one run per
// task, median time, 332 targets in the screen's registry. AI can read all of them, not press all.
const RESULTS = [
  { value: '16 of 16', label: 'benchmark tasks solved' },
  { value: '14 min', label: 'median time per task' },
  { value: '332', label: 'screen controls AI can read' },
];

const LINKS = [
  { label: 'Paper →', href: PAPER_URL },
  { label: 'Benchmark →', href: BENCHMARK_URL },
];

const PICTURE_ALT =
  'HexaArm drawn with real HexaStudio commands: along the forearm the letters fade into metal, and the gripper holds a carton';

export const AiProgramming: React.FC = () => {
  return (
    <section id="ai" className="bg-hexa-bg py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[26rem_minmax(0,1fr)]">
          <div>
            <Reveal>
              <p className="font-mono-plex text-xs font-bold uppercase tracking-[0.28em] text-hexa-ink2 sm:text-[11px]">
                HexaStudio × AI
              </p>
            </Reveal>
            <Reveal variant="blur-rise" delay={80}>
              <h2 className="mt-6 font-display text-3xl leading-snug text-white sm:text-3xl lg:text-4xl">
                From words
                <br />
                <span className="text-white/40">to motion</span>
              </h2>
            </Reveal>
            <Reveal delay={160}>
              <div className="mt-7 space-y-4 font-sans text-lg leading-relaxed sm:text-base">
                <p className="text-white">
                  HexaStudio is the first industrial robot programming tool with full
                  agentic capabilities.
                </p>
                <p className="text-hexa-ink2">
                  AI works on the operator's screen: the same buttons, the same interlocks.
                  The controller checks every program with a dry run, then runs it on the
                  built-in digital twin. A person sees every press and can take over at any
                  step.
                </p>
              </div>
            </Reveal>
            <Reveal delay={240}>
              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-5">
                <Button variant="primary" href={FILM_URL}>
                  Watch the film
                </Button>
                {LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="-my-3 inline-flex items-center py-3 font-mono-plex text-sm font-bold uppercase tracking-[0.18em] text-hexa-ink2 transition-colors duration-200 hover:text-white sm:text-xs"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </Reveal>
          </div>

          <Reveal variant="scale-media" className="mx-auto w-full max-w-[660px] lg:mr-0">
            {/* Not lazy: on a phone the exploded-view video above would take the connection first and leave a hole here. */}
            <picture>
              <source type="image/avif" srcSet="/media/ai-arm-1000.avif 1000w, /media/ai-arm-1600.avif 1600w" sizes="(min-width: 740px) 660px, 100vw" />
              <source type="image/webp" srcSet="/media/ai-arm-1000.webp 1000w, /media/ai-arm-1600.webp 1600w" sizes="(min-width: 740px) 660px, 100vw" />
              <img src="/media/ai-arm-1000.jpg" alt={PICTURE_ALT} width={1600} height={1600} decoding="async" className="h-auto w-full" />
            </picture>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 sm:grid-cols-3 sm:gap-4 md:gap-12">
          {RESULTS.map((result, i) => (
            <Reveal key={result.value} delay={i * 100}>
              <div className="space-y-3 border-t border-white/10 pt-6">
                <span className="block font-mono-plex text-5xl text-white sm:text-3xl md:text-4xl lg:text-5xl [font-variant-numeric:tabular-nums]">
                  {result.value}
                </span>
                <span className="block whitespace-nowrap font-sans text-base leading-relaxed text-hexa-ink2 sm:text-sm">
                  {result.label}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-10 font-sans text-base text-hexa-ink3 sm:text-sm">
            Claude Code, one run per task. Every run on the digital twin, not on a physical robot.
          </p>
        </Reveal>
      </div>
    </section>
  );
};
