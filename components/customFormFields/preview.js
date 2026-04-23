import PropTypes from "prop-types";

const PreviewField = ({ fieldValue, editField }) => {
  return (
    <div className="input-group">
      <label className="input-label" htmlFor="payment-field-email">
        <div className="label-text">
          {fieldValue.label}
          {fieldValue.required ? <span className="required">*</span> : ""}
          &nbsp;&nbsp;
          <a className="form-link addition" onClick={editField}>
            edit field
          </a>
        </div>
      </label>
      {(fieldValue.field_type.value === "single_line" ||
        fieldValue.field_type.value === "number") && (
        <input disabled readOnly type="text" className="input-text" />
      )}
      {fieldValue.field_type.value === "multi_line" && (
        <textarea disabled readOnly className="input-textarea" />
      )}
      {fieldValue.field_type.value === "select" && (
        <select className="select-option">
          {fieldValue.options.map((option, index) => (
            <option key={`${option.value}-${index}`}>{option.value}</option>
          ))}
        </select>
      )}
      {fieldValue.field_type.value === "radio" && (
        <div className="radio-button-group y-axis">
          {fieldValue.options.map((option, index) => (
            <div
              className="radio-button-wrapper"
              key={`${option.value}-${index}`}
            >
              <input className="radio-button" type="radio" disabled readOnly />
              <label className="radio-button-label disabled">
                {option.value}
              </label>
            </div>
          ))}
        </div>
      )}
      {fieldValue.field_type.value === "checkbox" && (
        <div className="checkbox-group">
          <input className="checkbox" type="checkbox" disabled readOnly />
          <label className="checkbox-label disabled">{fieldValue.label}</label>
        </div>
      )}
    </div>
  );
};

PreviewField.propTypes = {
  editField: PropTypes.func.isRequired,
  fieldValue: PropTypes.instanceOf(Object).isRequired
};

export default PreviewField;
