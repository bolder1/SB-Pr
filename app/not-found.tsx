import Link from "next/link";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <div className="flex min-h-[70dvh] items-center pt-28">
      <Container>
        <div className="text-center">
          <p className="font-serif text-[clamp(80px,18vw,200px)] italic leading-none text-ink-faint">
            404
          </p>
          <p className="mt-4 text-ink-dim">
            This frame doesn&apos;t exist on the canvas.
          </p>
          <Link
            href="/"
            className="mt-8 inline-block border-b border-accent pb-1 font-display transition-colors hover:text-accent"
          >
            ← Back home
          </Link>
        </div>
      </Container>
    </div>
  );
}
