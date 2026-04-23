import PropTypes from "prop-types";
import { useState, useEffect, useCallback, useMemo } from "react";

import { logToConsole } from "../../../lib/object";
import SelectInput from "../../../components/inputs/selectInput/selectInput";

const Settings = ({ telnyxCall, telnyxClient, telnyxAudioRef }) => {
  const [speakers, setSpeakers] = useState({});
  const [microphones, setMicroPhones] = useState({});
  const [speaker, setSpeaker] = useState(telnyxCall?.options.speakerId);
  const [microphone, setMicroPhone] = useState(telnyxCall?.options.micId);

  const setAudios = useCallback(() => {
    telnyxClient.getAudioInDevices().then((results) => {
      const micObj = {};
      results.forEach(({ deviceId, label }) => {
        micObj[deviceId] = { label, value: deviceId };
      });
      setMicroPhones(micObj);
    });
    telnyxClient.getAudioOutDevices().then((results) => {
      const speakerObj = {};
      results.forEach(({ deviceId, label }) => {
        speakerObj[deviceId] = { label, value: deviceId };
      });
      setSpeakers(speakerObj);
    });
  }, [telnyxClient]);

  useEffect(() => setAudios(), [setAudios]);

  useEffect(() => {
    if (speaker) {
      telnyxAudioRef.current.pause();
      telnyxAudioRef.current
        .setSinkId(speaker)
        .then(() => logToConsole(`Speaker changed to ${speakers[speaker].label}`))
        .catch((error) => logToConsole(`Audio output device attachment error: ${error}`))
        .finally(() => telnyxAudioRef.current.play());
    }
  }, [speaker, speakers, telnyxAudioRef]);

  const selectMicroPhone = ({ label, value }) => {
    telnyxCall.setAudioInDevice(value).then(() => {
      navigator.mediaDevices
        .getUserMedia({
          audio: { deviceId: value }
        })
        .then(() => {
          setMicroPhone(value);
          logToConsole(`Microphone changed to ${label}`);
        })
        .catch((error) => logToConsole(`Audio input device attachment error: ${error}`));
    });
  };

  const selectSpeaker = ({ value }) => {
    telnyxCall.setAudioOutDevice(value).then(() => {
      setSpeaker(value);
    });
  };

  const speakersArray = useMemo(() => Object.values(speakers), [speakers]);
  const micArray = useMemo(() => Object.values(microphones), [microphones]);

  return (
    <div>
      <div className="dropdown-menu is-opened assign-conversation for-call-participants is-dark">
        <div className="dropdown-content">
          <div className="dropdown-menu-body">
            <div className="dropdown-menu-background">
              <div className="dropdown-menu-generic-header-container">
                <h6 className="dropdown-menu-generic-header">Audio settings</h6>
              </div>
              <div className="dropdown-menu-script-inner">
                {speakersArray.length > 0 && (
                  <div className="input-group">
                    <label className="input-label">
                      <div className="label-text label-text-flexed">
                        <span>Speaker</span>
                      </div>
                    </label>
                    <SelectInput
                      name="speaker"
                      options={speakersArray}
                      onChange={selectSpeaker}
                      value={speakers[speaker]}
                      className="select-option"
                      placeholder="Select speaker"
                    />
                  </div>
                )}
                {micArray.length > 0 && (
                  <div className="input-group">
                    <label className="input-label">
                      <div className="label-text label-text-flexed">
                        <span>Microphone</span>
                      </div>
                    </label>
                    <SelectInput
                      usePortal
                      name="microphone"
                      options={micArray}
                      placeholder="Select mic"
                      className="select-option"
                      onChange={selectMicroPhone}
                      value={microphones[microphone]}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Settings.propTypes = {
  telnyxCall: PropTypes.instanceOf(Object).isRequired,
  telnyxClient: PropTypes.instanceOf(Object).isRequired,
  telnyxAudioRef: PropTypes.instanceOf(Object).isRequired
};

export default Settings;
