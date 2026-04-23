import Slider from "react-slick";
import PropTypes from "prop-types";

import slick from "./css/thirdParty/slick";
import slickTheme from "./css/thirdParty/slick-theme";

// TODO are we using this file. fix props if we are
// TODO fonts aren't loading in the css files
const SlickCarousel = ({
  speed,
  autoplay,
  infinite,
  children,
  sliderRef,
  slidesToShow,
  pauseOnHover,
  variableWidth,
  slidesToScroll
}) => {
  const settings = {
    speed: speed,
    draggable: true,
    infinite: infinite,
    focusOnSelect: true,
    easing: "linear",
    autoplaySpeed: 0,
    responsive: [
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ],
    slidesToShow: slidesToShow,
    slidesToScroll: slidesToScroll
  };

  if (autoplay) settings.autoplay = autoplay;
  if (pauseOnHover) settings.pauseOnHover = pauseOnHover;
  if (variableWidth) settings.variableWidth = variableWidth;

  return (
    <>
      {/* // todo i think we can just pass it in */}
      <Slider ref={(c) => (sliderRef.current = c)} {...settings}>
        {children}
      </Slider>
      <style jsx>{slick}</style>
      <style jsx>{slickTheme}</style>
    </>
  );
};

SlickCarousel.defaultProps = {
  speed: 500,
  slidesToShow: 3,
  autoplay: false,
  infinite: false,
  slidesToScroll: 1,
  pauseOnHover: false,
  variableWidth: false
};

SlickCarousel.propTypes = {
  speed: PropTypes.number,
  autoplay: PropTypes.bool,
  pauseOnHover: PropTypes.bool,
  variableWidth: PropTypes.bool,
  slidesToScroll: PropTypes.number,
  children: PropTypes.instanceOf(Array).isRequired,
  sliderRef: PropTypes.instanceOf(Object).isRequired
};

export default SlickCarousel;
