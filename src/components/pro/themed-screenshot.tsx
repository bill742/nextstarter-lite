"use client";

import { Moon, Sun } from "lucide-react";
import Image from "next/image";
import { useTheme } from "next-themes";
import { useState, useSyncExternalStore } from "react";

import { cn } from "@/lib/utils";

type Mode = "dark" | "light";

/** One capture of the screen in one colour mode. */
export interface ScreenshotVariant {
  /** Description of the UI for non-visual readers. */
  alt: string;
  /** Intrinsic pixel height of the source file. */
  height: number;
  /** Path under `/public`. */
  src: string;
  /** Intrinsic pixel width of the source file. */
  width: number;
}

interface ThemedScreenshotProps {
  /** The visible line under the frame: what this proves, for every reader. */
  caption: string;
  dark: ScreenshotVariant;
  light: ScreenshotVariant;
}

const MODES: { icon: typeof Sun; label: string; mode: Mode }[] = [
  { icon: Sun, label: "Light", mode: "light" },
  { icon: Moon, label: "Dark", mode: "dark" },
];

/**
 * A framed screenshot captured in both light and dark mode, shown one at a
 * time with a sun/moon switch in the corner of the frame.
 *
 * The frame starts in whichever mode the visitor is browsing in, so the shot
 * matches the page around it. Flipping the switch — or the site's own theme
 * toggle — reveals the other capture in a circle that grows out of the
 * switch, the same gesture as a theme change, rather than a hard cut. With
 * reduced motion the swap is instant.
 *
 * Both captures sit in one box sized to the taller of the two, so the frame
 * never jumps height when it flips. Each layer carries its own background,
 * which hides the strip left under the shorter capture.
 *
 * Only the visible capture is exposed to assistive technology; the hidden one
 * is `aria-hidden`, so its alt text is not read out as a second image.
 *
 * @param caption - The visible claim under the frame
 * @param dark - The dark-mode capture
 * @param light - The light-mode capture
 * @returns A captioned screenshot with a light/dark switch.
 */
const ThemedScreenshot = ({ caption, dark, light }: ThemedScreenshotProps) => {
  const { resolvedTheme } = useTheme();
  const [choice, setChoice] = useState<Mode | null>(null);

  // The theme is unknown on the server, so the first render is always dark
  // (as the frame was before this component existed) to keep hydration clean.
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const siteMode: Mode =
    mounted && resolvedTheme === "light" ? "light" : "dark";
  const shown = choice ?? siteMode;

  // The box takes the shape of the taller capture so neither is cropped.
  const aspect = Math.min(dark.width / dark.height, light.width / light.height);

  const variants = { dark, light };

  // A strip-shaped capture (the RTL header) is too short to host the switch
  // without covering the very thing it shows, so there it sits above the
  // frame instead of in its corner.
  const isStrip = aspect > 6;

  const modeSwitch = (
    <div
      aria-label="Screenshot colour mode"
      className={cn(
        "flex w-fit gap-0.5 rounded-full border border-stone-300/60 bg-white/80 p-0.5 shadow-sm backdrop-blur dark:border-stone-600/60 dark:bg-stone-900/80",
        isStrip ? "ml-auto" : "absolute top-2 right-2 z-20"
      )}
      role="group"
    >
      {MODES.map(({ icon: Icon, label, mode }) => (
        <button
          key={mode}
          aria-label={`Show ${label.toLowerCase()} mode`}
          aria-pressed={shown === mode}
          className={cn(
            "flex size-7 items-center justify-center rounded-full transition-colors focus-visible:ring-2 focus-visible:ring-amber-600 focus-visible:outline-none",
            shown === mode
              ? "bg-amber-700 text-white"
              : "text-stone-600 hover:bg-stone-200 dark:text-stone-300 dark:hover:bg-stone-700"
          )}
          onClick={() => setChoice(mode)}
          type="button"
        >
          <Icon aria-hidden className="size-3.5" />
        </button>
      ))}
    </div>
  );

  return (
    <figure className="space-y-3 pt-3">
      {isStrip && modeSwitch}
      <div
        className="relative overflow-hidden rounded-lg border border-stone-200 bg-stone-950 shadow-sm dark:border-stone-700"
        style={{ aspectRatio: aspect }}
      >
        {(["light", "dark"] as const).map((mode) => {
          const variant = variants[mode];
          const active = mode === shown;
          return (
            <div
              key={mode}
              aria-hidden={!active}
              className={cn(
                "absolute inset-0",
                mode === "light" ? "bg-stone-100" : "bg-stone-950",
                // The incoming layer sits on top and grows from the switch;
                // the outgoing one waits until it is covered before it
                // collapses, so nothing behind it ever shows through.
                active
                  ? "z-10 transition-[clip-path] duration-700 ease-out [clip-path:circle(150%_at_calc(100%-2.5rem)_1.5rem)] motion-reduce:transition-none"
                  : "z-0 transition-[clip-path] delay-700 duration-0 [clip-path:circle(0%_at_calc(100%-2.5rem)_1.5rem)] motion-reduce:delay-0"
              )}
            >
              <Image
                alt={active ? variant.alt : ""}
                className="object-contain object-top"
                fill
                // The card these sit in is capped at max-w-3xl less its
                // padding, so there is no point serving anything wider than
                // ~704px on desktop.
                sizes="(min-width: 768px) 704px, 100vw"
                src={variant.src}
              />
            </div>
          );
        })}

        {!isStrip && modeSwitch}
      </div>
      <figcaption className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">
        {caption}
      </figcaption>
    </figure>
  );
};

ThemedScreenshot.displayName = "ThemedScreenshot";

export default ThemedScreenshot;
