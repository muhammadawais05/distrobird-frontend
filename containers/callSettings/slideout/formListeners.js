import PropTypes from "prop-types";
import { digits } from "../../../lib/resourceUtil/callSettings";
import OnFormFieldChange from "../../../components/onFormFieldChange";

const FormListeners = ({ form }) => (
  <>
    {Object.keys(digits).map((digit) => (
      <OnFormFieldChange
        key={digit}
        field={`ivr_keys[${digit}].action`}
        onChange={(action) => {
          form.change(`ivr_keys[${digit}].enabled`, !!action?.value);
        }}
      />
    ))}
  </>
);

FormListeners.propTypes = {
  form: PropTypes.objectOf(PropTypes.any).isRequired
};

export default FormListeners;
