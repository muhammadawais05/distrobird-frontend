import PropTypes from "prop-types";
import { OnChange } from "react-final-form-listeners";

const OnFormFieldChange = ({ field, onChange }) => (
  <OnChange name={field}>
    {(value, previousValue) => {
      onChange(value, previousValue);
      return <></>;
    }}
  </OnChange>
);

OnFormFieldChange.propTypes = {
  field: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired
};

export default OnFormFieldChange;
