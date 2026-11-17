import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import HeroBoard from "./HeroBoard";

/** Headline line that slides up from behind a mask (animated by gsap below). */
function Line({ children }) {
  return (
    <span className="block overflow-hidden pb-[0.2em] -mb-[0.2em]">
      <span data-line className="block">
        {children}
      </span>
    </span>
  );
}

export default function HeroSection() {
  const heroRef = useRef(null);

  // One page-load sequence: headline lines, then copy and buttons, with the board rising alongside.
  useLayoutEffect(() => {
    const root = heroRef.current;
    if (!root) return undefined;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from("[data-line]", { yPercent: 110, duration: 0.9, stagger: 0.1 })
        .from(
          "[data-hero-fade]",
          { opacity: 0, y: 16, duration: 0.65, stagger: 0.1, clearProps: "all" },
          "-=0.5"
        )
        .from(
          "[data-hero-board]",
          { opacity: 0, y: 28, duration: 0.9, clearProps: "all" },
          0.25
        );
    }, root);

    return () => ctx.revert();
  }, []);

  // Shared orange-to-black button treatment for both hero actions.
  const heroButtonClass =
    "group relative inline-flex min-h-12 items-center justify-center overflow-hidden rounded-xl border border-[var(--primary)] bg-[var(--primary)] px-7 py-3 text-sm font-bold text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--focus)]";

  return (
    <section
      ref={heroRef}
      id="home"
      className="relative isolate flex min-h-[calc(100svh-4rem)] items-center justify-center overflow-hidden border-b border-[var(--border)] bg-[var(--background)] text-[var(--text)]"
    >
      {/* faint dot grid, fades out toward the edges */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-70 [background-image:radial-gradient(var(--border)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_40%_50%,black,transparent_70%)]"
      />

      {/* two fixed-width columns, centred as a pair with a tight gap; spare room goes to the left/right edges */}
      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-10 sm:px-8 sm:py-12 lg:grid-cols-[minmax(0,34rem)_minmax(0,28rem)] lg:justify-center lg:gap-10 lg:px-12 lg:py-8">
        <div>
          <h1 className="max-w-3xl text-[32px] font-extrabold leading-[1.12] tracking-[-0.045em] min-[380px]:text-[38px] sm:text-5xl sm:leading-[1.05] sm:tracking-[-0.055em] lg:text-6xl">
            <Line>Plan less.</Line>
            <Line>Achieve more.</Line>
          </h1>

          <p
            data-hero-fade
            className="mt-6 max-w-lg text-base leading-7 text-[var(--text-muted)] sm:text-lg sm:leading-8"
          >
            Organize your tasks, manage your projects, and keep your
            priorities in focus. TaskFlow brings everything together so
            you can spend less time planning and more time making
            progress.
          </p>

          <div
            data-hero-fade
            className="relative z-20 mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link to="/register" className={heroButtonClass}>
              {/* Black fill enters from the top and covers the orange background. */}
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-y-full bg-black transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
              />
              <span className="relative z-10 text-white">Get Started Free</span>
            </Link>

            <a href="#features" className={heroButtonClass}>
              {/* Use the same top-to-bottom black hover sweep as the primary action. */}
              <span
                aria-hidden="true"
                className="absolute inset-0 -translate-y-full bg-black transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0 motion-reduce:transition-none"
              />
              <span className="relative z-10 text-white">Explore Features</span>
            </a>
          </div>
        </div>

        <div className="flex justify-center">
          <HeroBoard />
        </div>
      </div>
    </section>
  );
}
