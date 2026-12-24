import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { useRef } from "react";
import { SectionLabel } from "@/components/ui/SectionLabel";
import { SunDial } from "@/components/visuals/SunDial";
import { useTheme, type Theme } from "@/hooks/useTheme";

// Word colour endpoints per theme: unlit foreground → lit gold.
// (motion interpolates concrete colours, so these mirror the CSS tokens.)
const WORD_COLORS: Record<Theme, { fg: string; accent: string }> = {
  dark: { fg: "#edebe6", accent: "#e3be67" },
  light: { fg: "#17150e", accent: "#9a7a28" },
};

const TEXT = "A small team. Technical, ambitious work — built properly.";

// Words that pick up the accent once lit.
const EMPHASIS = new Set(["Technical,", "ambitious", "properly."]);

export function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.55"] });
  const words = TEXT.split(" ");
  const theme = useTheme();

  return (
    <section aria-label="About Arka" className="relative py-28 md:py-44">
      <div className="shell grid gap-10 md:grid-cols-12">
        <SectionLabel index="01" className="md:col-span-3 md:pt-4">
          Arka
        </SectionLabel>
        <p
          ref={ref}
          className="text-[clamp(1.75rem,3.9vw,3.75rem)] font-medium leading-[1.08] tracking-[-0.035em] md:col-span-9"
        >
          <span className="sr-only">{TEXT}</span>
          {/* Keyed by theme so the colour transforms rebuild with the right
              endpoints when the visitor switches between light and dark. */}
          <span aria-hidden="true" key={theme}>
            {words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} accent={EMPHASIS.has(w)} theme={theme}>
                {w}
              </Word>
            ))}
          </span>
        </p>
      </div>
      <SunDial className="shell mt-16 md:mt-24" />
    </section>
  );
}

function Word({
  children,
  progress,
  range,
  accent,
  theme,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  accent: boolean;
  theme: Theme;
}) {
  const { fg, accent: lit } = WORD_COLORS[theme];
  const opacity = useTransform(progress, range, [0.14, 1]);
  const color = useTransform(progress, [range[0], range[1]], accent ? [fg, lit] : [fg, fg]);
  return (
    <motion.span style={{ opacity, color }} className="inline-block whitespace-pre">
      {children}{" "}
    </motion.span>
  );
}
