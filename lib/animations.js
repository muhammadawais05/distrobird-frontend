export const opacityAnimationProps = {
  exit: { opacity: 0 },
  animate: { opacity: 1 },
  initial: { opacity: 0 },
  transition: { ease: "easeIn" }
};

export const dropdownAnimationProps = {
  exit: { opacity: 0 },
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.2, ease: "easeIn" }
};

export const collapsibleAnimationProps = {
  exit: { opacity: 0 },
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  transition: { duration: 0.3, ease: "easeIn" }
};

export const rightNotificationAnimationProps = {
  animate: { x: 0 },
  exit: { x: 600 },
  initial: { x: 600 },
  transition: { ease: "easeIn" }
};

export const leftNotificationAnimationProps = {
  animate: { x: 0 },
  exit: { x: -600 },
  initial: { x: -600 },
  transition: { ease: "easeIn" }
};

export const rightSlideoutAnimationProps = {
  transition: {
    mass: 0.48,
    damping: 9,
    stiffness: 60,
    ease: "easeIn",
    type: "spring"
  },
  exit: { x: 600 },
  animate: { x: 0 },
  initial: { x: 600 }
};

export const leftSlideoutAnimationProps = {
  transition: {
    mass: 0.45,
    damping: 9,
    stiffness: 60,
    ease: "easeIn",
    type: "spring"
  },
  animate: { x: 0 },
  exit: { x: -600 },
  initial: { x: -600 }
};
