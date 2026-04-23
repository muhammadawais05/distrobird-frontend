import PropTypes from "prop-types";
import { motion } from "framer-motion";

import {
  opacityAnimationProps,
  leftSlideoutAnimationProps,
  rightSlideoutAnimationProps
} from "../../../lib/animations";

const SlideoutWrapper = ({ left, element, children, overlayElement, wrapperClassName, overlayWrapperClassName }) => {
  const Wrapper = motion[element];
  const OverlayWrapper = motion[overlayElement];

  return (
    <OverlayWrapper key="overlay" {...opacityAnimationProps} className={overlayWrapperClassName}>
      <Wrapper
        key="distro-slideout"
        className={wrapperClassName}
        {...(left ? leftSlideoutAnimationProps : rightSlideoutAnimationProps)}
      >
        {children}
      </Wrapper>
    </OverlayWrapper>
  );
};

SlideoutWrapper.defaultProps = {
  left: false,
  element: "div",
  children: undefined,
  wrapperClassName: "",
  overlayElement: "div",
  overlayWrapperClassName: ""
};

SlideoutWrapper.propTypes = {
  left: PropTypes.bool,
  children: PropTypes.node,
  element: PropTypes.string,
  overlayElement: PropTypes.string,
  wrapperClassName: PropTypes.string,
  overlayWrapperClassName: PropTypes.string
};

export default SlideoutWrapper;
