import PropTypes from "prop-types";

const CONNECTION_STATUS = [
  { label: "Connected", value: "yes" },
  { label: "Not connected", value: "no" }
];

const ConnectionStatus = ({ values, formChange }) => {
  const onChange = (value) => {
    if (values.connection_status === value) return;

    formChange("connection_status", value);
    formChange("disposition", undefined);
    formChange("outcome_type", undefined);
  };

  return (
    <div className="dropdown-menu-background">
      <div className="dropdown-menu-generic-header-container">
        <h6 className="dropdown-menu-generic-header">Connection status</h6>
      </div>
      <div className="dropdown-menu-script-inner">
        <div className="dropdown-menu-toggle-input-inner-container">
          {CONNECTION_STATUS.map((status) => (
            <label key={status.value} className="container">
              {status.label}
              <input
                type="radio"
                name="connection_status"
                onChange={() => onChange(status.value)}
                checked={values.connection_status === status.value}
              />
              <span className="checkmark" />
            </label>
          ))}
        </div>
      </div>
    </div>
  );
};

ConnectionStatus.propTypes = {
  formChange: PropTypes.func.isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default ConnectionStatus;
