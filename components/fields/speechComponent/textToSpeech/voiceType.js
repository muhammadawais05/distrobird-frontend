import PropTypes from "prop-types";
import { Field } from "react-final-form";

import MediaPlayer from "../player";
import SelectField from "../../selectField";
import { voiceTypeOptions } from "../../../../lib/resourceUtil/callSettings";

const VoiceType = ({
  unset,
  speech,
  playing,
  audioRef,
  speechUrl,
  previewing,
  speechText,
  getPreview,
  stopPreview,
  doNotValidate,
  togglePreview,
  speechFieldName,
  voiceTypeFieldName,
  speechUrlFieldName,
  speechTextFieldName
}) => {
  return (
    <>
      <div className="input-sub-group-child">
        <label className="input-label single-line">
          <p className="left-text label-text">Select agent voice</p>
          <p className="right">
            {unset && speechUrl ? (
              <a
                href="#"
                className="form-link is-danger"
                onClick={(e) => {
                  e.preventDefault();
                  if (playing) stopPreview();
                  unset({
                    speechFieldName,
                    speechUrlFieldName,
                    speechTextFieldName
                  });
                }}
              >
                Remove
              </a>
            ) : null}
            {unset && speechUrl && speechText ? <>&nbsp; • &nbsp;</> : ""}
            {speechText && !playing && (
              <Field
                name={speechFieldName}
                validate={(value) => (doNotValidate || value || speechUrl ? undefined : "Required")}
                render={({ input: { onChange } }) => (
                  <a
                    className={`form-link addition${speech || speechUrl ? "" : " error"}`}
                    onClick={(e) => {
                      e.preventDefault();
                      speech || speechUrl ? togglePreview() : getPreview(onChange);
                    }}
                  >
                    {speech || speechUrl
                      ? "Play Preview"
                      : `${previewing ? "Fetching preview..." : `${playing ? "Previewing" : "Save & Preview"}`}`}
                  </a>
                )}
              />
            )}
            {playing && (
              <a
                className="form-link is-danger"
                onClick={(e) => {
                  e.preventDefault();
                  stopPreview();
                }}
              >
                Stop preview
              </a>
            )}
          </p>
        </label>
        <SelectField name={voiceTypeFieldName} options={voiceTypeOptions} />
      </div>
      {playing && <MediaPlayer audio={audioRef.current} />}
    </>
  );
};

VoiceType.defaultProps = {
  unset: undefined,
  speech: undefined,
  speechUrl: undefined,
  doNotValidate: false
};

VoiceType.propTypes = {
  unset: PropTypes.func,
  speech: PropTypes.string,
  speechUrl: PropTypes.string,
  doNotValidate: PropTypes.bool,
  playing: PropTypes.bool.isRequired,
  previewing: PropTypes.bool.isRequired,
  getPreview: PropTypes.func.isRequired,
  stopPreview: PropTypes.func.isRequired,
  speechText: PropTypes.string.isRequired,
  togglePreview: PropTypes.func.isRequired,
  speechFieldName: PropTypes.string.isRequired,
  voiceTypeFieldName: PropTypes.string.isRequired,
  speechUrlFieldName: PropTypes.string.isRequired,
  speechTextFieldName: PropTypes.string.isRequired,
  audioRef: PropTypes.instanceOf(Object).isRequired
};

export default VoiceType;
