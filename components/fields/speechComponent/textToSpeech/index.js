import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useState, useEffect, useCallback } from "react";

import VoiceType from "./voiceType";
import SpeechTextFieldName from "./speechTextFieldName";
import getTextToSpeechPreview from "../../../../actions/utilities/getTextToSpeechPreview";
import CollapsibleWrapper from "../../../../containers/common/animations/collapsibleWrapper";

const TextToSpeech = ({
  unset,
  speech,
  online,
  speechUrl,
  voiceType,
  speechText,
  withWrapper,
  doNotValidate,
  speechFieldName,
  speechUrlFieldName,
  voiceTypeFieldName,
  speechTextFieldName,
  convertTextToSpeech,
  speechTextFieldLabel
}) => {
  const audioRef = useRef();
  const objectUrl = useRef();
  const [playing, setPlaying] = useState(false);
  const [previewing, setPreviewing] = useState(false);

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

  useEffect(() => {
    audioRef.current.onended = () => {
      setPlaying(false);
      revokeObjectUrl();
    };
    return () => {
      revokeObjectUrl();
    };
  }, [revokeObjectUrl]);

  const onLoadedMetadata = useCallback(() => {
    setPlaying(true);
    audioRef.current.play();
  }, []);

  const getPreview = useCallback(
    async (onChange) => {
      if (!(playing || previewing) && online) {
        setPreviewing(true);
        convertTextToSpeech({
          value: speechText,
          voice_type: voiceType.value
        })
          .then((response) => {
            const file = new File([response.data], `${speechFieldName}.mp3`, {
              type: "audio/mp3"
            });
            onChange(file);
            playPreview();
          })
          .finally(() => {
            setPreviewing(false);
          });
      }
    },
    [online, playing, previewing, speechText, playPreview, speechFieldName, voiceType.value, convertTextToSpeech]
  );

  const renderWithWrapper = () => {
    return (
      <CollapsibleWrapper wrapperClassName="input-sub-group">
        <div className="custom-fields-wrapper input-sub-group">
          <div className="input-sub-group-child">
            <SpeechTextFieldName
              doNotValidate={doNotValidate}
              speechTextFieldName={speechTextFieldName}
              speechTextFieldLabel={speechTextFieldLabel}
            />
          </div>
          <VoiceType
            unset={unset}
            speech={speech}
            playing={playing}
            audioRef={audioRef}
            speechUrl={speechUrl}
            previewing={previewing}
            speechText={speechText}
            getPreview={getPreview}
            stopPreview={stopPreview}
            togglePreview={togglePreview}
            doNotValidate={doNotValidate}
            speechFieldName={speechFieldName}
            voiceTypeFieldName={voiceTypeFieldName}
            speechUrlFieldName={speechUrlFieldName}
            speechTextFieldName={speechTextFieldName}
          />
        </div>
      </CollapsibleWrapper>
    );
  };

  const renderWithoutWrapper = () => {
    return (
      <CollapsibleWrapper>
        <div className="input-group">
          <SpeechTextFieldName
            doNotValidate={doNotValidate}
            speechTextFieldName={speechTextFieldName}
            speechTextFieldLabel={speechTextFieldLabel}
          />
        </div>
        <div className="input-group">
          <div className="input-sub-group">
            <VoiceType
              unset={unset}
              speech={speech}
              playing={playing}
              audioRef={audioRef}
              speechUrl={speechUrl}
              previewing={previewing}
              speechText={speechText}
              getPreview={getPreview}
              stopPreview={stopPreview}
              togglePreview={togglePreview}
              doNotValidate={doNotValidate}
              speechFieldName={speechFieldName}
              voiceTypeFieldName={voiceTypeFieldName}
              speechUrlFieldName={speechUrlFieldName}
              speechTextFieldName={speechTextFieldName}
            />
          </div>
        </div>
      </CollapsibleWrapper>
    );
  };

  return (
    <>
      <audio ref={audioRef} onLoadedMetadata={onLoadedMetadata} />
      {withWrapper ? renderWithWrapper() : renderWithoutWrapper()}
    </>
  );
};

TextToSpeech.defaultProps = {
  speechUrl: "",
  unset: undefined,
  speech: undefined,
  withWrapper: false,
  doNotValidate: false
};

TextToSpeech.propTypes = {
  unset: PropTypes.func,
  speechUrl: PropTypes.string,
  withWrapper: PropTypes.bool,
  doNotValidate: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  speechText: PropTypes.string.isRequired,
  speechFieldName: PropTypes.string.isRequired,
  speech: PropTypes.objectOf(PropTypes.object),
  convertTextToSpeech: PropTypes.func.isRequired,
  speechUrlFieldName: PropTypes.string.isRequired,
  voiceTypeFieldName: PropTypes.string.isRequired,
  speechTextFieldName: PropTypes.string.isRequired,
  speechTextFieldLabel: PropTypes.string.isRequired,
  voiceType: PropTypes.objectOf(PropTypes.string).isRequired
};

const mapDispatchToProps = (dispatch) => ({
  convertTextToSpeech: (params) => dispatch(getTextToSpeechPreview(params))
});

export default connect(null, mapDispatchToProps)(TextToSpeech);
