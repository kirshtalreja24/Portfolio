export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/** Runs `tick` once per 60th of a second until it returns false. `wake` restarts it. */
export function createLoop(tick: () => boolean) {
  const STEP = 1000 / 60;
  let frame = 0;
  let last = 0;
  const step = (now: number) => {
    let live = true;
    // Fixed steps keep the springs the same speed on 60Hz and 144Hz screens.
    const steps = Math.min(4, Math.floor((now - last) / STEP));
    for (let i = 0; i < steps && live; i++) live = tick();
    last += steps * STEP;
    if (now - last > STEP * 4) last = now;
    frame = live ? requestAnimationFrame(step) : 0;
  };
  return {
    wake() {
      if (frame) return;
      last = performance.now() - STEP;
      frame = requestAnimationFrame(step);
    },
    stop() {
      cancelAnimationFrame(frame);
      frame = 0;
    },
  };
}
