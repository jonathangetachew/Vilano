// eslint-disable-next-line import/no-extraneous-dependencies
import { quintOut } from 'svelte/easing';

const MAX_DURATION = 600;

export default function superFly(
  node,
  { delay = 0, duration = 300, x = 0, y = 0, motion = quintOut, none = false }
) {
  const reducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reducedMotion) {
    return {
      delay: 0,
      duration: 0,
      css: () => '',
    };
  }

  const style = getComputedStyle(node);
  const transform = style.transform === 'none' ? '' : style.transform;
  const transitionDuration = Math.min(duration, MAX_DURATION);

  return {
    delay,
    duration: transitionDuration,
    css: (t) => {
      const easeMotion = motion(t);
      if (none) return ``;
      return `
        transform: ${transform} translate(${(1 - easeMotion) * x}px, ${
        (1 - easeMotion) * y
      }px)`;
    },
  };
}
