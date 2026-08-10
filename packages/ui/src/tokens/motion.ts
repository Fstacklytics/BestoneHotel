export const bestoneMotionTokens = {
  duration: {
    instant: '120ms',
    precise: '220ms',
    calm: '320ms',
    editorial: '520ms',
    cinematic: '760ms',
  },
  easing: {
    enter: 'cubic-bezier(0.16, 1, 0.3, 1)',
    exit: 'cubic-bezier(0.7, 0, 0.84, 0)',
    shift: 'cubic-bezier(0.22, 0.61, 0.36, 1)',
    precise: 'cubic-bezier(0.33, 1, 0.68, 1)',
    slowReveal: 'cubic-bezier(0.19, 1, 0.22, 1)',
  },
} as const;
