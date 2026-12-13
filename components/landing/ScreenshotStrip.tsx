import Image from "next/image";
import type { Screenshot } from "@/data/projects";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./SectionHeading";

interface ScreenshotStripProps {
  name: string;
  featured?: boolean;
  screenshots?: Screenshot[];
}

export function ScreenshotStrip({ name, screenshots, featured }: ScreenshotStripProps) {
  if (!screenshots || screenshots.length === 0) {
    return null;
  }

  return (
    <section aria-labelledby="screenshots-heading" className={featured ? undefined : "space-y-6"}>
      {featured ? (
        <h2 id="screenshots-heading" className="sr-only">{name} in action</h2>
      ) : (
        <SectionHeading id="screenshots-heading" eyebrow="In the app" title="Screens" />
      )}
      <div
        role="region"
        aria-label={`${name} screenshots`}
        tabIndex={0}
        className={cn(
          "flex overflow-x-auto pb-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#d1b59a]",
          featured ? "snap-x snap-proximity gap-3 lg:grid lg:auto-cols-fr lg:grid-flow-col" : "gap-5 rounded-3xl",
        )}
      >
        {screenshots.map((screenshot) => (
          <div
            key={screenshot.src}
            className={cn(
              "shrink-0 overflow-hidden border border-hairline bg-surface shadow-sm",
              featured ? "w-52 snap-start rounded-2xl lg:w-auto" : "rounded-3xl",
            )}
          >
            <Image
              src={screenshot.src}
              alt={screenshot.alt}
              width={screenshot.width}
              height={screenshot.height}
              unoptimized
              loading="lazy"
              decoding="async"
              className={featured ? "h-auto w-full" : "h-[480px] max-h-[480px] w-auto object-cover"}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
