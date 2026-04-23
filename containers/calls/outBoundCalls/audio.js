import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useRef, useState, useCallback, useEffect } from "react";

import { logToConsole } from "../../../lib/object";
import { INBOUND_CALL_SOUND_URL } from "../../../config/call";
import { testMicrophone } from "../../../lib/resourceUtil/call";
import SelectInput from "../../../components/inputs/selectInput/selectInput";

const Audio = ({ change, values, telnyxClient }) => {
  const [speakers, setSpeakers] = useState([]);
  const [recording, setRecording] = useState(false);
  const [microphones, setMicroPhones] = useState([]);

  const audio = useRef();
  const mediaRecorder = useRef();

  const toggleRecording = useCallback(() => setRecording((value) => !value), []);

  const setAudios = useCallback(() => {
    telnyxClient.getAudioInDevices().then((results) => {
      setMicroPhones(results.map(({ deviceId, label }) => ({ label, value: deviceId })));
    });
    telnyxClient.getAudioOutDevices().then((results) => {
      setSpeakers(results.map(({ deviceId, label }) => ({ label, value: deviceId })));
    });
  }, [telnyxClient]);

  const testMic = useCallback(() => {
    if (!recording) {
      toggleRecording();
      testMicrophone(audio, values, mediaRecorder, toggleRecording);
    }
  }, [values, recording, toggleRecording]);

  const onMicChange = useCallback(
    async (value) => {
      change("microphone", value);
      if (mediaRecorder.current?.state === "recording") {
        mediaRecorder.current.stop();
      }
    },
    [change]
  );

  const testSpeaker = useCallback(() => {
    audio.current
      .setSinkId(values.speaker.value)
      .then(() => {
        logToConsole(`Testing speaker on ${values.speaker.value}`);
      })
      .catch((error) => logToConsole(`Audio output device attachment error: ${error}`))
      .finally(() => audio.current.play());
  }, [values]);

  const onSpeakerChange = useCallback(
    (value) => {
      audio.current.pause();
      change("speaker", value);
    },
    [change]
  );

  useEffect(() => {
    if (telnyxClient) setAudios();
  }, [setAudios, telnyxClient]);

  useEffect(() => {
    const currentAudio = audio.current;
    currentAudio.src = INBOUND_CALL_SOUND_URL;
    currentAudio.addEventListener("pause", () => {
      currentAudio.src = INBOUND_CALL_SOUND_URL;
    });
    return () => currentAudio.pause();
  }, []);

  return (
    <>
      <audio ref={audio} />
      {speakers.length > 0 && (
        <div className="dropdown-item">
          <div className="input-group">
            <label className="input-label">
              <p className="label-text">Speaker</p>
              {values.speaker ? (
                <a onClick={testSpeaker} className="label-right">
                  Test Speaker
                </a>
              ) : null}
            </label>
            <Field
              name="speaker"
              id="bnm-features"
              options={speakers}
              component={SelectInput}
              className="select-option"
              onChange={onSpeakerChange}
              placeholder="Select speaker"
            />
          </div>
        </div>
      )}
      {microphones.length > 0 && (
        <div className="dropdown-item">
          <div className="input-group">
            <label className="input-label">
              <p className="label-text">Microphone</p>
              {values.microphone ? (
                <a onClick={testMic} className="label-right">
                  {recording ? "Say something" : "Test Mic"}
                </a>
              ) : null}
            </label>
            <Field
              name="microphone"
              id="bnm-features"
              options={microphones}
              onChange={onMicChange}
              component={SelectInput}
              className="select-option"
              placeholder="Select microphone"
            />
          </div>
        </div>
      )}
    </>
  );
};

Audio.defaultProps = {
  telnyxClient: undefined
};

Audio.propTypes = {
  change: PropTypes.func.isRequired,
  telnyxClient: PropTypes.instanceOf(Object),
  values: PropTypes.instanceOf(Object).isRequired
};

export default Audio;
