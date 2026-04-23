import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useCallback, useEffect } from "react";

import Teams from "./teams";
import Members from "./members";
import CallDispositions from "./callDispositions";
import { getModelName } from "../../../../config/modelMap";

const INPUTS = {
  team: Teams,
  member: Members,
  call_disposition: CallDispositions
};

const AsyncSelectInput = ({ auth, value, online, onChange, operator }) => {
  const handleChange = useCallback(
    (val) => {
      const validationError = val?.value ? null : "is missing value";
      onChange(val, `${operator.label} ${val?.label || ""}`, validationError);
    },
    [onChange, operator.label]
  );

  // NOTE: Run only on mount
  // NOTE: Notify expression builder of default value on mount
  useEffect(() => {
    handleChange(value);
  }, []);

  const Input = INPUTS[getModelName(operator.resourceType)];

  return <Input auth={auth} value={value} online={online} handleChange={handleChange} />;
};

AsyncSelectInput.defaultProps = {
  value: undefined
};

AsyncSelectInput.propTypes = {
  online: PropTypes.bool.isRequired,
  value: PropTypes.instanceOf(Object),
  onChange: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  operator: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ auth, online: { online } }) => ({
  auth,
  online
});

export default connect(mapStateToProps)(AsyncSelectInput);
