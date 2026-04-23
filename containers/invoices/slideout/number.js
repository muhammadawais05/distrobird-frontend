import PropTypes from "prop-types";

import AsyncValidateTextInput from "../../../components/fields/asyncTextInput";

const InvoiceNumber = ({
  form,
  onNumberBlur,
  generateNumber,
  setOnAsyncValidation,
  setIsAsyncValidatingNumberState
}) => {
  return (
    <div className="input-group">
      <label className="input-label single-line">
        <div className="label-text">Invoice number</div>
        <p className="right">
          <a className="form-link addition" onClick={generateNumber}>
            Generate number
          </a>
        </p>
      </label>
      <AsyncValidateTextInput
        name="number"
        placeholder=""
        id="invoice-number"
        onBlur={onNumberBlur}
        className="input-text"
        setOnAsyncValidation={setOnAsyncValidation}
        validate={value => (value ? undefined : "Required")}
        onChange={e => form.change("number", e.target.value)}
        setAsyncValidatingState={setIsAsyncValidatingNumberState}
      />
    </div>
  );
};

InvoiceNumber.propTypes = {
  onNumberBlur: PropTypes.func.isRequired,
  generateNumber: PropTypes.func.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  setOnAsyncValidation: PropTypes.func.isRequired,
  setIsAsyncValidatingNumberState: PropTypes.func.isRequired
};

export default InvoiceNumber;
