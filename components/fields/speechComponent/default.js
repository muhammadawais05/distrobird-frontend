import PropTypes from "prop-types";
import { useRef, useEffect, useState, useCallback } from "react";

import MediaPlayer from "./player";
import { defaultFiles } from "../../../lib/resourceUtil/callSettings";
import CollapsibleWrapper from "../../../containers/common/animations/collapsibleWrapper";

const DefaultAudio = ({ speechFieldName }) => {
  const [playing, setPlaying] = useState(false);

  const audioRef = useRef(new Audio(`/sounds/${defaultFiles[speechFieldName].fileName}`));

  audioRef.current.onended = () => {
    setPlaying(false);
  };

  const stopPreview = useCallback(() => {
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setPlaying(false);
  }, []);

  const playPreview = useCallback(() => {
    setPlaying(true);
    audioRef.current.play();
  }, []);

  const togglePreview = useCallback(() => {
    if (playing) {
      stopPreview();
    } else {
      playPreview();
    }
  }, [playPreview, playing, stopPreview]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => audio.pause();
  }, []);

  return (
    <>
      <CollapsibleWrapper wrapperClassName="input-sub-group">
        <div className="custom-fields-wrapper input-sub-group">
          <label className="input-label single-line">
            <p className="left-text label-text" />
            <p className="right">
              <a onClick={togglePreview} className="form-link addition">
                {playing ? "Stop Preview" : "Play Preview"}
              </a>
            </p>
          </label>
          <MediaPlayer audio={audioRef.current} />
        </div>
      </CollapsibleWrapper>
    </>
  );
};

DefaultAudio.propTypes = {
  speechFieldName: PropTypes.string.isRequired
};

export default DefaultAudio;
