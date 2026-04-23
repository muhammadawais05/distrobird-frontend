import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useRef, useEffect, useState, useCallback } from "react";

import MediaPlayer from "./player";
import CollapsibleWrapper from "../../../containers/common/animations/collapsibleWrapper";

const fileTypes = ["audio/mp4", "audio/mp3", "audio/wav", "audio/mpeg", "audio/mpeg3", "audio/x-wav", "audio/x-mpeg-3"];

const UploadSpeech = ({
  unset,
  speech,
  online,
  speechUrl,
  withWrapper,
  doNotValidate,
  speechFieldName,
  speechUrlFieldName
}) => {
  const audioRef = useRef();
  const objectUrl = useRef();
  const [playing, setPlaying] = useState(false);

  const revokeObjectUrl = useCallback(() => {
    const url = speechUrl || objectUrl.current;
    if (url) window.URL.revokeObjectURL(url);
  }, [speechUrl]);

  const createObjectURL = useCallback(() => {
    objectUrl.current = undefined;
    if (speech) objectUrl.current = window.URL.createObjectURL(speech);
  }, [speech]);

  const stopPreview = useCallback(() => {
    audioRef.current.pause();
    audioRef.current.currentTime = 0;
    setPlaying(false);
  }, []);

  const playPreview = useCallback(() => {
    if (online || objectUrl.current) {
      createObjectURL();
      audioRef.current.src = objectUrl.current || speechUrl;
      audioRef.current.load();
    }
  }, [createObjectURL, online, speechUrl]);

  const togglePreview = useCallback(() => {
    if (playing) {
      stopPreview();
    } else {
      playPreview();
    }
  }, [playPreview, playing, stopPreview]);

  const uploadText = useCallback(() => {
    if (speech) return speech.name;
    if (!speechUrl) return "Upload a recorded file (mp3/wav) only";

    const arr = speechUrl.split("/");
    return arr[arr.length - 1];
  }, [speech, speechUrl]);

  const onLoadedMetadata = useCallback(() => {
    setPlaying(true);
    audioRef.current.play();
  }, []);

  useEffect(() => {
    audioRef.current.onended = () => {
      setPlaying(false);
      revokeObjectUrl();
    };
    return () => {
      revokeObjectUrl();
    };
  }, [revokeObjectUrl]);

  return (
    <>
      <audio ref={audioRef} onLoadedMetadata={onLoadedMetadata} />
      <CollapsibleWrapper wrapperClassName="input-sub-group">
        <Field
          name={speechFieldName}
          validate={(value) => (doNotValidate || value || speechUrl ? undefined : "Required")}
          render={({ meta: { touched, invalid }, input: { onChange, onFocus, onBlur } }) => {
            return (
              <div className={withWrapper ? "custom-fields-wrapper input-sub-group" : ""}>
                <label className="input-label single-line">
                  <p className="left-text label-text">{uploadText()}</p>
                  <p className="right">
                    {unset && speechUrl ? (
                      <>
                        <a
                          href="#"
                          className="form-link is-danger"
                          onClick={(e) => {
                            e.preventDefault();
                            if (playing) stopPreview();
                            unset({ speechFieldName, speechUrlFieldName });
                          }}
                        >
                          Remove
                        </a>
                        &nbsp; • &nbsp;
                      </>
                    ) : (
                      speech && (
                        <>
                          <a
                            href="#"
                            className="form-link is-danger"
                            onClick={(e) => {
                              e.preventDefault();
                              if (playing) stopPreview();
                              onChange(undefined);
                            }}
                          >
                            Remove
                          </a>
                          &nbsp; • &nbsp;
                        </>
                      )
                    )}
                    {(speech || speechUrl) && !playing && (
                      <a onClick={togglePreview} className="form-link addition">
                        Play Preview
                      </a>
                    )}
                    {playing && (
                      <a onClick={togglePreview} className="form-link addition">
                        Stop Preview
                      </a>
                    )}
                  </p>
                </label>
                <div className="single-line for-ivr-config-record">
                  <input
                    type="file"
                    onBlur={onBlur}
                    onFocus={onFocus}
                    accept=".mp3,.wav"
                    id={speechFieldName}
                    className="record-file-upload"
                    onChange={(event) => {
                      const file = event.target.files[0];
                      if (file) {
                        if (fileTypes.includes(file.type)) {
                          onChange(file);
                        }
                      }
                    }}
                  />
                  <label
                    htmlFor={speechFieldName}
                    className={`record-file-upload-btn${touched && invalid ? " error" : ""}`}
                  >
                    <span className="button-icon">
                      <i className="far fa-file-audio" />
                    </span>
                    <span className="button-text">Choose file</span>
                  </label>
                </div>
                {playing && <MediaPlayer audio={audioRef.current} />}
              </div>
            );
          }}
        />
      </CollapsibleWrapper>
    </>
  );
};

UploadSpeech.defaultProps = {
  speechUrl: "",
  unset: undefined,
  speech: undefined,
  withWrapper: false,
  doNotValidate: false
};

UploadSpeech.propTypes = {
  unset: PropTypes.func,
  speechUrl: PropTypes.string,
  withWrapper: PropTypes.bool,
  doNotValidate: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  speechFieldName: PropTypes.string.isRequired,
  speech: PropTypes.objectOf(PropTypes.object),
  speechUrlFieldName: PropTypes.string.isRequired
};

export default UploadSpeech;
