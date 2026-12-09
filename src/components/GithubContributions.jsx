import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Github, ChevronLeft, ChevronRight, Flame, ExternalLink } from "lucide-react";
import contributions2024 from "@/assets/github_contributions_2024.png";
import contributions2025 from "@/assets/github_contributions_2025.png";
import contributions2026 from "@/assets/github_contributions_2026.png";

const SLIDES = [
  {
    year: 2024,
    count: 142,
    image: contributions2024,
    alt: "GitHub contribution graph showing 142 contributions in 2024",
  },
  {
    year: 2025,
    count: 253,
    image: contributions2025,
    alt: "GitHub contribution graph showing 253 contributions in 2025",
  },
  {
    year: 2026,
    count: 145,
    image: contributions2026,
    alt: "GitHub contribution graph showing 145 contributions in 2026 so far",
  },
];

const AUTO_ADVANCE_MS = 5000;

const GithubContributions = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  const goTo = useCallback(
    (nextIndex) => {
      setDirection(nextIndex > index ? 1 : -1);
      setIndex((nextIndex + SLIDES.length) % SLIDES.length);
    },
    [index]
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (isPaused) return undefined;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, AUTO_ADVANCE_MS);
    return () => clearInterval(timer);
  }, [isPaused]);

  const active = SLIDES[index];

  return (
    <section
      id="github-contributions"
      className="py-4 lg:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="container mx-auto max-w-5xl">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 lg:mb-14"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
              GitHub Contributions
            </span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto rounded-full mb-4" />
          <p className="text-muted-foreground max-w-xl mx-auto text-sm sm:text-base">
            A year-over-year look at how consistently I ship code — pulled straight from my GitHub activity graph.
          </p>
        </motion.div>

        {/* Carousel Card */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative bg-card/80 md:backdrop-blur-sm border border-border rounded-2xl p-5 sm:p-7 shadow-lg"
        >
          {/* Stat + caption row, swaps per slide */}
          <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.year}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ duration: 0.35 }}
                className="flex items-center gap-2.5"
              >
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground leading-tight">
                    {active.count} contributions
                  </p>
                  <p className="text-xs text-muted-foreground leading-tight">
                    in {active.year}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>

            <a
              href="https://github.com/Shabanshaikhramajn"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
            >
              <Github className="w-4 h-4" />
              View GitHub Profile
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Image stage */}
          <div className="relative rounded-xl bg-[#0d1117] border border-border/50 overflow-hidden">
            <div className="relative w-full aspect-[986/243] overflow-hidden">
              <AnimatePresence initial={false} custom={direction} mode="wait">
                <motion.img loading="lazy" decoding="async"
                  key={active.year}
                  src={active.image}
                  alt={active.alt}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -direction * 40 }}
                  transition={{ duration: 0.55, ease: "easeInOut" }}
                  className="absolute inset-0 w-full h-full object-contain p-3 sm:p-4"
                />
              </AnimatePresence>
            </div>

            {/* Prev / Next arrows */}
            <button
              onClick={prev}
              aria-label="Previous year"
              className="absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 border border-white/15 flex items-center justify-center text-white transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={next}
              aria-label="Next year"
              className="absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/40 hover:bg-black/60 border border-white/15 flex items-center justify-center text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Dot indicators */}
          <div className="flex items-center justify-center gap-2 mt-5">
            {SLIDES.map((slide, i) => (
              <button
                key={slide.year}
                onClick={() => goTo(i)}
                aria-label={`Show ${slide.year} contributions`}
                className="relative h-2 rounded-full transition-all duration-300"
                style={{ width: i === index ? 24 : 8 }}
              >
                <span
                  className={`absolute inset-0 rounded-full ${
                    i === index
                      ? "bg-gradient-to-r from-blue-500 to-cyan-500"
                      : "bg-muted hover:bg-muted-foreground/40"
                  }`}
                />
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default GithubContributions;
