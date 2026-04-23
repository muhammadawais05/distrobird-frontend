import PropTypes from "prop-types";
import { useRef, useState, useEffect } from "react";

const Progress = ({ ringDuration, publishedAt }) => {
  const [progress, setProgres] = useState(0);

  const timeout = useRef();

  const progressInterval = ringDuration * 10;

  useEffect(() => {
    if (progress >= 100) return;
    clearTimeout(timeout.current);
    timeout.current = setTimeout(() => {
      setProgres(progress + 1);
    }, progressInterval);
  }, [progress, progressInterval]);

  useEffect(() => {
    clearTimeout(timeout.current);
    setProgres(0);
    timeout.current = setTimeout(() => {
      setProgres(progress + 1);
    }, progressInterval);
  }, [publishedAt]);

  return <progress className="progress is-small" value={progress} max="100" />;
};

Progress.propTypes = {
  publishedAt: PropTypes.number.isRequired,
  ringDuration: PropTypes.number.isRequired
};

export default Progress;
