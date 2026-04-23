import PropTypes from "prop-types";
import { Field } from "react-final-form";

import TextInput from "../inputs/textInput";
import SelectField from "../fields/selectField";
import { countries } from "../../config/countries";

const BillingAddressFields = ({
  placeholder,
  idOfCityField,
  idOfStateField,
  nameOfCityField,
  idOfAddressField,
  nameOfStateField,
  nameOfAddressField,
  nameOfCountryField
}) => (
  <>
    <div className="input-group">
      <label className="input-label">
        <div className="label-text">Billing Address</div>
      </label>
      <SelectField
        options={countries}
        placeholder={placeholder}
        name={nameOfCountryField}
        validate={(country) => (country?.value ? undefined : "This is required")}
      />
    </div>
    <div className="dual-line">
      <div className="input-group">
        <label className="input-label" htmlFor="billing-city">
          City
        </label>
        <Field
          placeholder="City"
          id={idOfCityField}
          component={TextInput}
          className="input-text"
          name={nameOfCityField}
          validate={(value) => (value ? undefined : "This is required")}
        />
      </div>
      <div className="input-group">
        <label className="input-label" htmlFor="billing-state">
          State
        </label>
        <Field
          placeholder="State"
          id={idOfStateField}
          component={TextInput}
          className="input-text"
          name={nameOfStateField}
          validate={(value) => (value ? undefined : "This is required")}
        />
      </div>
    </div>

    <div className="input-group reset">
      <label className="input-label" htmlFor="billing-state">
        Address
      </label>
      <Field
        id={idOfAddressField}
        placeholder="Address"
        component={TextInput}
        className="input-text"
        name={nameOfAddressField}
        validate={(value) => (value ? undefined : "This is required")}
      />
    </div>
  </>
);

BillingAddressFields.defaultProps = {
  idOfCityField: "",
  idOfStateField: "",
  idOfAddressField: "",
  placeholder: undefined
};

BillingAddressFields.propTypes = {
  placeholder: PropTypes.string,
  idOfCityField: PropTypes.string,
  idOfStateField: PropTypes.string,
  idOfAddressField: PropTypes.string,
  nameOfCityField: PropTypes.string.isRequired,
  nameOfStateField: PropTypes.string.isRequired,
  nameOfAddressField: PropTypes.string.isRequired,
  nameOfCountryField: PropTypes.string.isRequired
};

export default BillingAddressFields;
