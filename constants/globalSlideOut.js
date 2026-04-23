const EmptySlideout = () => <></>;

const INITIAL_STATE = {
  extraClasses: [],
  showSlideOut: false,
  children: EmptySlideout
};
const SHOW_GLOBAL_SLIDE_OUT = "SHOW_GLOBAL_SLIDE_OUT";
const CLOSE_GLOBAL_SLIDE_OUT = "CLOSE_GLOBAL_SLIDE_OUT";

export { INITIAL_STATE, SHOW_GLOBAL_SLIDE_OUT, CLOSE_GLOBAL_SLIDE_OUT, EmptySlideout };
