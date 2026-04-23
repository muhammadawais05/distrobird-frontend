import PropTypes from "prop-types";
import { useEffect, useState, useRef } from "react";

const Timer = ({ countTo, children }) => {
  const timer = useRef(null);
  const [counting, setCounting] = useState(true);

  useEffect(() => {
    timer.current = setTimeout(() => {
      setCounting(false);
      clearTimeout(timer.current);
    }, countTo * 1000);
    return () => clearTimeout(timer.current);
  }, [countTo]);

  return children(counting);
};

Timer.propTypes = {
  children: PropTypes.func.isRequired,
  countTo: PropTypes.number.isRequired
};

export default Timer;
