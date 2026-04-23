import { useState } from "react";
import PropTypes from "prop-types";

const WithCarousel = ({ children }) => {
  const [position, setPosition] = useState(0);

  return children({ position, setPosition });
};

WithCarousel.propTypes = {
  children: PropTypes.func.isRequired
};

export default WithCarousel;
