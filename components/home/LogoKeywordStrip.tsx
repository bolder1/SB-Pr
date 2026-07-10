import { Marquee } from "@/components/motion/Marquee";
import { site } from "@/lib/site";

export function LogoKeywordStrip() {
  return (
    <section aria-label="Designed and shipped" className="border-t border-hairline py-8">
      <p className="mb-6 text-center font-display text-xs uppercase tracking-[0.2em] text-ink-faint">
        Designed &amp; Shipped
      </p>
      <Marquee durationSec={30} fade>
        {site.shipped.map((item) => (
          <span
            key={item}
            className="flex flex-shrink-0 items-center px-10 font-display text-lg font-semibold text-ink-dim"
          >
            {item}
            <span aria-hidden className="ml-20 h-1.5 w-1.5 rounded-full bg-accent/50" />
          </span>
        ))}
      </Marquee>
    </section>
  );
}
