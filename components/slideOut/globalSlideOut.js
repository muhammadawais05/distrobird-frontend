import PropTypes from "prop-types";
import { connect } from "react-redux";

import SlideoutWrapper from "../../containers/common/animations/slideoutWrapper";
import AnimationWrapper from "../../containers/common/animations/animationWrapper";

const globalSlideOut = ({
  auth,
  online,
  children,
  extraClasses,
  showSlideOut
}) => {
  return (
    <AnimationWrapper>
      {showSlideOut && (
        <SlideoutWrapper
          element="section"
          overlayWrapperClassName="slideout-underlay"
          wrapperClassName={`slideout opened ${extraClasses.join(" ")}`}
        >
          {children({ online, auth })}
        </SlideoutWrapper>
      )}
    </AnimationWrapper>
  );
};

globalSlideOut.defaultProps = {
  extraClasses: []
};

globalSlideOut.propTypes = {
  online: PropTypes.bool.isRequired,
  showSlideOut: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  extraClasses: PropTypes.arrayOf(PropTypes.string),
  children: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({
  globalSlideOut: { children, extraClasses, showSlideOut }
}) => ({
  children,
  extraClasses,
  showSlideOut
});

export default connect(mapStateToProps)(globalSlideOut);
