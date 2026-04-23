import PropTypes from "prop-types";
import { Field } from "react-final-form";

import { CONNECTION_STATUS } from "../../../../lib/callUtil";
import SelectInput from "../../../../components/inputs/selectInput/selectInput";

const ConnectionStatus = ({ values, formChange }) => {
  const onChange = (value) => {
    if (values.connection_status === value) return;

    formChange("connection", value);
    formChange("disposition", undefined);
    formChange("outcome_type", undefined);
  };

  return (
    <div className="input-group">
      <div className="input-group">
        <label className="input-label">Connection status</label>
        <Field
          name="connection"
          onChange={onChange}
          component={SelectInput}
          className="input-select"
          options={CONNECTION_STATUS}
          placeholder="Select connection status"
          validate={(val) => (val ? undefined : "Required")}
        />
      </div>
    </div>
  );
};

ConnectionStatus.propTypes = {
  formChange: PropTypes.func.isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default ConnectionStatus;
