import PropTypes from "prop-types";
import { Field } from "react-final-form";

import TextArea from "../../../inputs/textarea";

const SpeechTextFieldName = ({
  doNotValidate,
  speechTextFieldName,
  speechTextFieldLabel
}) => {
  return (
    <>
      <label className="input-label">
        <span className="label-text">{speechTextFieldLabel}</span>
      </label>
      <Field
        component={TextArea}
        className="input-textarea"
        name={speechTextFieldName}
        validate={(value) =>
          doNotValidate || value ? undefined : "Text is required"
        }
      />
    </>
  );
};

SpeechTextFieldName.defaultProps = {
  doNotValidate: false
};

SpeechTextFieldName.propTypes = {
  doNotValidate: PropTypes.bool,
  speechTextFieldName: PropTypes.string.isRequired,
  speechTextFieldLabel: PropTypes.string.isRequired
};

export default SpeechTextFieldName;
