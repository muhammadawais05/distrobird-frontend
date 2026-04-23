import PropTypes from "prop-types";

import SlideoutWrapper from "../../containers/common/animations/slideoutWrapper";
import AnimationWrapper from "../../containers/common/animations/animationWrapper";

const navigatorSlideOut = ({ navigatorSlideOut: { showSlideOut, children, className } }) => {
  return (
    <AnimationWrapper>
      {showSlideOut && (
        <SlideoutWrapper
          left
          overlayElement="section"
          wrapperClassName={className}
          overlayWrapperClassName="slideout-underlay has-sm-sidebar"
        >
          {children}
        </SlideoutWrapper>
      )}
    </AnimationWrapper>
  );
};

navigatorSlideOut.propTypes = {
  navigatorSlideOut: PropTypes.instanceOf(Object).isRequired
};

export default navigatorSlideOut;
