import React, { useEffect, useRef } from 'react';

/**
 * Page background. Built to be cheap to scroll over:
 *  - soft glows are radial gradients (no blur() filter, which is very expensive to repaint),
 *  - the only motion is a slow CSS transform on large screens, which runs on the GPU,
 *  - phones and "reduce motion" users get a fully static background,
 *  - the cursor glow moves with a transform, updated at most once per frame.
 */
const glow = (color) => `radial-gradient(closest-side, ${color}, transparent)`;

const AnimatedBackground = () => {
  const cursorRef = useRef(null);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (min-width: 768px)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const el = cursorRef.current;
    if (!canHover || reduce || !el) return undefined;

    let raf = 0;
    let x = -500;
    let y = -500;
    const paint = () => {
      raf = 0;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const onMove = (e) => {
      x = e.clientX - 250;
      y = e.clientY - 250;
      if (!raf) raf = requestAnimationFrame(paint);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="absolute inset-0 bg-background" />

      <div
        ref={cursorRef}
        className="hidden md:block absolute top-0 left-0 w-[500px] h-[500px] will-change-transform"
        style={{ background: glow('rgba(99,102,241,0.12)'), transform: 'translate3d(-500px,-500px,0)' }}
      />

      <div className="bg-glow bg-glow-a" style={{ background: glow('rgba(59,130,246,0.16)') }} />
      <div className="bg-glow bg-glow-b" style={{ background: glow('rgba(168,85,247,0.15)') }} />
      <div className="bg-glow bg-glow-c" style={{ background: glow('rgba(16,185,129,0.12)') }} />

      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
    </div>
  );
};

export default AnimatedBackground;
