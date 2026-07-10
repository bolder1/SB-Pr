import type { Heading } from "@/lib/case-content";

// Minimal rich text: **bold** segments render as emphasized ink.
export function Rich({ text }: { text: string }) {
  const parts = text.split("**");
  return (
    <>
      {parts.map((p, i) =>
        i % 2 === 1 ? (
          <strong key={i} className="font-medium text-ink">
            {p}
          </strong>
        ) : (
          <span key={i}>{p}</span>
        ),
      )}
    </>
  );
}

// Section heading with the signature serif-italic accent word.
export function CaseHeading({ heading, as: Tag = "h2" }: { heading: Heading; as?: "h2" | "h3" }) {
  return (
    <Tag className="font-display text-[clamp(26px,3.4vw,40px)] font-semibold leading-[1.1] tracking-[-0.015em]">
      {heading.pre}
      {heading.em && (
        <em className="font-serif font-normal text-accent [font-style:italic]">{heading.em}</em>
      )}
      {heading.post}
    </Tag>
  );
}

