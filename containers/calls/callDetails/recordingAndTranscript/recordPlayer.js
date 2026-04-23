import Proptypes from "prop-types";
import { useRef, useEffect, useState, useCallback } from "react";

import Image from "../../../../components/image";
import skip15Image from "../../../../public/images/skip-15.svg";
import next15Image from "../../../../public/images/next-15.svg";
import Dropdown from "../../../../components/dropdowns/dropdown";
import playIconBlackImage from "../../../../public/images/play-icon-black.svg";
import { formatAudioDuration, playbackSpeeds } from "../../../../lib/callUtil";

const RecordPlayer = ({ conference }) => {
  const interval = useRef();
  const audioRef = useRef();

  const [stage, setStage] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(playbackSpeeds[3]);

  const cleanUp = useCallback(() => {});

  useEffect(() => {
    const currentAudioRef = audioRef.current;
    const currentInterval = interval.current;
    return () => {
      currentAudioRef.pause();
      clearInterval(currentInterval);
    };
  }, []);

  useEffect(() => {
    audioRef.current.load();
  }, []);

  useEffect(() => {
    audioRef.current.playbackRate = speed;
  }, [speed]);

  const onEnded = useCallback(() => {
    setPlaying(false);
  }, []);

  const onError = useCallback(() => {}, []);

  const onLoadedMetadata = useCallback(() => {
    setLoaded(true);
  }, []);

  const pause = useCallback(() => {
    audioRef.current.pause();
    clearInterval(interval.current);
    setPlaying(false);
  }, []);

  const play = useCallback(() => {
    if (!loaded) return;

    setPlaying(true);
    audioRef.current.play();
    interval.current = setInterval(() => {
      if (audioRef.current) setStage(audioRef.current.currentTime);
    }, 1000);
  }, [loaded]);

  const togglePlay = useCallback(() => {
    if (playing) {
      pause();
    } else {
      play();
    }
  }, [play, playing, pause]);

  const forward = useCallback(() => {
    if (!loaded) return;

    if (audioRef.current.currentTime > audioRef.current.duration - 15) {
      audioRef.current.currentTime = audioRef.current.duration;
    } else {
      audioRef.current.currentTime += 15;
    }

    if (!playing) setStage(audioRef.current.currentTime);
  }, [loaded, playing]);

  const rewind = useCallback(() => {
    if (!loaded) return;

    if (audioRef.current.duration - 15 < 0) {
      audioRef.current.currentTime = 0;
    } else {
      audioRef.current.currentTime -= 15;
    }

    if (!playing) setStage(audioRef.current.currentTime);
  }, [loaded, playing]);

  const stagePercent = useCallback(() => {
    if (!loaded) return 7;

    const percent = (stage / audioRef.current.duration) * 100.0;
    if (percent >= 100) return 102;
    return percent > 7 ? percent : 7;
  }, [stage, loaded]);

  const currentTime = useCallback(() => {
    if (!loaded) return "loading...";

    return `${formatAudioDuration(audioRef.current.currentTime || "0.0")}/${formatAudioDuration(
      audioRef.current.duration
    )}`;
  }, [loaded]);

  return (
    <>
      <audio
        ref={audioRef}
        onEnded={onEnded}
        onError={onError}
        onLoadedMetadata={onLoadedMetadata}
        src={conference.attributes.recording_url}
      />
      <div className="recording-controls-wrapper">
        <div className="recording-wrapper">
          <div className="recording-player">
            <div className="recording-action-wrapper">
              <Image alt="" onClick={rewind} className="recording-action" src={skip15Image} />
              <Image alt="" onClick={togglePlay} className="recording-action play" src={playIconBlackImage} />
              <Image alt="" onClick={forward} className="recording-action" src={next15Image} />
            </div>
            <div className="recording-timetrack">
              <div className="time-indicator" style={{ width: `${stagePercent()}%` }} />
            </div>
            <span className="current-time">{currentTime()}</span>
          </div>
          <div className="dropdown play-speed">
            <Dropdown
              Child={({ closeDropdown }) => {
                return (
                  <div className="dropdown-content">
                    {playbackSpeeds.map((playbackSpeed) => (
                      <a
                        href="#"
                        key={playbackSpeed}
                        className="dropdown-item"
                        onClick={() => {
                          setSpeed(playbackSpeed);
                          closeDropdown();
                        }}
                      >
                        <span className="filter-option">{`${playbackSpeed}x`}</span>
                        {playbackSpeed === speed && <i className="fas fa-check fa-sm" />}
                      </a>
                    ))}
                  </div>
                );
              }}
              contentWrapperClassName="dropdown-menu task-owner play-speed is-opened"
              Trigger={({ onClick }) => {
                return (
                  <div onClick={onClick} className="dropdown-trigger">
                    <svg width="10" height="10" fill="none" viewBox="0 0 10 10" xmlns="http://www.w3.org/2000/svg">
                      <path
                        d="M5.00016 0.833984C4.88966 0.833995 4.78369 0.877898 4.70555 0.956035C4.62741 1.03417 4.58351 1.14015 4.5835 1.25065V1.66732C4.58246 1.77493 4.6231 1.87876 4.6969 1.95708C4.7707 2.0354 4.87194 2.08214 4.97942 2.0875C5.0869 2.09287 5.19228 2.05644 5.27351 1.98586C5.35474 1.91527 5.40552 1.816 5.4152 1.70882C7.06159 1.91427 8.3335 3.29708 8.3335 5.00065C8.3335 6.8465 6.84601 8.33398 5.00016 8.33398C3.15431 8.33398 1.66683 6.8465 1.66683 5.00065C1.66683 4.10194 2.0202 3.29102 2.59619 2.69149C2.63433 2.65207 2.66431 2.60551 2.68441 2.55448C2.70451 2.50346 2.71435 2.44896 2.71334 2.39413C2.71234 2.33929 2.70052 2.28519 2.67857 2.23493C2.65661 2.18467 2.62495 2.13924 2.5854 2.10124C2.54585 2.06325 2.49919 2.03343 2.44809 2.0135C2.39699 1.99358 2.34246 1.98394 2.28763 1.98513C2.2328 1.98633 2.17874 1.99833 2.12856 2.02046C2.07838 2.04259 2.03306 2.07441 1.9952 2.1141C1.27619 2.86248 0.833496 3.8827 0.833496 5.00065C0.833496 7.29688 2.70393 9.16732 5.00016 9.16732C7.29639 9.16732 9.16683 7.29688 9.16683 5.00065C9.16683 2.70442 7.29639 0.833984 5.00016 0.833984ZM3.32902 2.91325C3.24617 2.91335 3.16522 2.93815 3.09653 2.98448C3.02784 3.03081 2.97452 3.09656 2.94338 3.17334C2.91224 3.25012 2.90469 3.33444 2.92171 3.41553C2.93872 3.49662 2.97952 3.57079 3.0389 3.62858L4.37679 4.96647C4.37215 5.05124 4.38482 5.13607 4.41404 5.21578C4.44327 5.29549 4.48842 5.3684 4.54675 5.43009C4.60508 5.49177 4.67537 5.54092 4.75333 5.57455C4.83128 5.60817 4.91527 5.62556 5.00016 5.62565C5.16592 5.62565 5.32489 5.5598 5.4421 5.44259C5.55932 5.32538 5.62516 5.16641 5.62516 5.00065C5.62516 4.83489 5.55932 4.67592 5.4421 4.55871C5.32489 4.4415 5.16592 4.37565 5.00016 4.37565C4.98876 4.37588 4.97736 4.37642 4.96598 4.37728L3.62809 3.03939C3.58922 2.99942 3.54271 2.96767 3.49134 2.946C3.43997 2.92434 3.38477 2.9132 3.32902 2.91325Z"
                        fill="black"
                      />
                    </svg>
                    <span className="play-speed-text">{`${speed}x`}</span>
                  </div>
                );
              }}
            />
          </div>
        </div>
      </div>
    </>
  );
};

RecordPlayer.propTypes = {
  conference: Proptypes.instanceOf(Object).isRequired
};

export default RecordPlayer;
