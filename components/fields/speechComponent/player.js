import PropTypes from "prop-types";
import { useState, useEffect } from "react";

import { doNothing } from "../../../lib/object";

const MediaPlayer = ({ audio }) => {
  const [stage, setStage] = useState(audio.currentTime);

  const interval = setInterval(() => {
    setStage(audio.paused ? 0 : audio.currentTime);
  }, 1000);

  useEffect(
    () => () => {
      clearInterval(interval);
    },
    [interval]
  );

  return (
    <div className="range-wrapper-container">
      <div className="range-wrapper">
        <input
          min="0"
          type="range"
          value={`${stage}`}
          onChange={doNothing}
          className="input-range"
          max={`${Math.floor(audio.duration)}`}
        />
      </div>
    </div>
  );
};

MediaPlayer.propTypes = {
  audio: PropTypes.instanceOf(Object).isRequired
};

export default MediaPlayer;
