import PropTypes from "prop-types";

import OnFormFieldChange from "../../onFormFieldChange";

const FormListeners = ({
  change,
  speechFieldName,
  speechUrlFieldName,
  voiceTypeFieldName,
  speechTextFieldName
}) => (
  <>
    <OnFormFieldChange
      field={speechTextFieldName}
      onChange={() => {
        change(speechFieldName, undefined);
        change(speechUrlFieldName, undefined);
      }}
    />
    <OnFormFieldChange
      field={speechFieldName}
      onChange={() => {
        change(speechUrlFieldName, undefined);
      }}
    />
    <OnFormFieldChange
      field={voiceTypeFieldName}
      onChange={() => {
        change(speechFieldName, undefined);
        change(speechUrlFieldName, undefined);
      }}
    />
  </>
);

FormListeners.propTypes = {
  change: PropTypes.func.isRequired,
  speechFieldName: PropTypes.string.isRequired,
  speechUrlFieldName: PropTypes.string.isRequired,
  voiceTypeFieldName: PropTypes.string.isRequired,
  speechTextFieldName: PropTypes.string.isRequired
};

export default FormListeners;
