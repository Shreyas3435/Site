import { TextLink } from "@/components/ui/Button";
import { RevealText, Reveal } from "@/components/ui/Reveal";
import { StatusDot } from "@/components/ui/StatusDot";

/**
 * A deliberately vague teaser for the studio's own product, still in development.
 * It names nothing on purpose: the point is to leave a question in the visitor's head.
 */
export function InTheLab() {
  return (
    <section id="lab" aria-labelledby="lab-title" className="relative overflow-hidden border-t border-line py-28 md:py-40">
      {/* Slow concentric rings: one drop, everything around it moves. */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-[-20%] flex w-[min(110vw,900px)] items-center justify-center md:right-[-8%]">
        {[0, 1.5, 3, 4.5].map((d) => (
          <span
            key={d}
            className="absolute aspect-square w-full rounded-full border border-accent/30 animate-ripple"
            style={{ animationDelay: `${d}s` }}
          />
        ))}
        <span className="absolute size-1.5 rounded-full bg-accent shadow-[0_0_24px_6px_color-mix(in_srgb,var(--color-accent)_35%,transparent)]" />
      </div>

      <div className="shell relative">
        <div className="max-w-2xl">
          <p className="eyebrow text-accent">[ In the lab ]</p>
          <RevealText
            id="lab-title"
            lines={["Every change", "sends a ripple."]}
            className="mt-8 text-title font-medium uppercase"
          />
          <Reveal className="mt-8 space-y-5 text-lede text-fg-2">
            <p>
              Between client projects, we're building something of our own. It starts with one question every team
              asks before a big decision: <em className="not-italic text-fg">what happens if…?</em>
            </p>
            <p className="text-base text-muted">Not ready to show yet. Soon.</p>
          </Reveal>
          <Reveal delay={0.1} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <StatusDot label="In development" className="eyebrow text-fg-2" />
            <TextLink to="/contact">Want early word?</TextLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
