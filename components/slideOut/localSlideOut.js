import PropTypes from "prop-types";

import SlideoutWrapper from "../../containers/common/animations/slideoutWrapper";
import AnimationWrapper from "../../containers/common/animations/animationWrapper";

const LocalSlideOut = ({ open, children, extraClasses }) => {
  return (
    <AnimationWrapper>
      {open && (
        <SlideoutWrapper
          element="section"
          overlayWrapperClassName="slideout-underlay"
          wrapperClassName={`slideout opened ${extraClasses.join(" ")}`}
        >
          {children}
        </SlideoutWrapper>
      )}
    </AnimationWrapper>
  );
};

LocalSlideOut.defaultProps = {
  extraClasses: [],
  children: undefined
};

LocalSlideOut.propTypes = {
  open: PropTypes.bool.isRequired,
  children: PropTypes.instanceOf(Object),
  extraClasses: PropTypes.arrayOf(PropTypes.string)
};

export default LocalSlideOut;
