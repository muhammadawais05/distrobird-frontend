import PropTypes from "prop-types";
import { Field } from "react-final-form";

import { urlValidator } from "../../../../lib/object";
import { required } from "../../../../lib/resourceUtil/auth";
import Checkbox from "../../../../components/inputs/checkbox";
import TextInput from "../../../../components/inputs/textInput";
import EmailField from "../../../../components/fields/emailField";
import SelectField from "../../../../components/fields/selectField";
import PhoneNumberField from "../../../../components/fields/phoneNumberField";
import { teamSizeOptions, clientSizeOptions } from "../../../../lib/resourceUtil/partners";

const PartnerContactPersonTab = ({ form }) => (
  <>
    <div className="input-group">
      <label className="input-label" htmlFor="partner-contact-name">
        <div className="label-text">Full name</div>
      </label>
      <Field
        type="text"
        name="full_name"
        validate={required}
        component={TextInput}
        className="input-text"
        id="partner-contact-name"
      />
    </div>
    <div className="input-group">
      <label className="input-label" htmlFor="partner-contact-title">
        <div className="label-text">Job title</div>
      </label>
      <Field
        type="text"
        name="title"
        validate={required}
        component={TextInput}
        className="input-text"
        id="partner-contact-title"
      />
    </div>
    <div className="input-group">
      <div className="single-line">
        <div className="single-line-child">
          <EmailField
            validateField
            id="partner-email"
            change={form.change}
            className="input-text"
            labelText="Email address"
          />
        </div>
        <div className="single-line-child">
          <section className="input-group">
            <label className="input-label">
              <div className="label-text">Phone number</div>
            </label>
            <PhoneNumberField requiredField name="phone_number" change={form.change} labelText="Phone number" />
          </section>
        </div>
      </div>
    </div>
    <div className="input-group">
      <div className="single-line">
        <div className="single-line-child">
          <label className="input-label" htmlFor="partner-company-name">
            <div className="label-text">Team size</div>
          </label>
          <SelectField name="team_size" className="select-option" options={teamSizeOptions} />
        </div>
        <div className="single-line-child">
          <label className="input-label" htmlFor="partner-company-name">
            <div className="label-text">Number of Clients</div>
          </label>
          <SelectField name="number_of_clients" className="select-option" options={clientSizeOptions} />
        </div>
      </div>
    </div>
    <div className="input-group">
      <label className="input-label" htmlFor="partner-company-website">
        <div className="label-text">Website</div>
      </label>
      <Field
        type="text"
        name="website"
        component={TextInput}
        className="input-text"
        id="partner-company-website"
        validate={(value) => {
          if (value) {
            return urlValidator(value) ? undefined : "Enter a valid website URL";
          }
          return "Required";
        }}
      />
    </div>
    <div className="input-group">
      <div className="single-line">
        <div className="single-line-child">
          <div className="checkbox-group">
            <Field
              type="checkbox"
              className="checkbox"
              component={Checkbox}
              name="has_integration_interest"
              labelclassname="checkbox-label"
              label="Has integration interest"
            />
          </div>
        </div>
        <div className="single-line-child">
          <div className="checkbox-group">
            <Field
              type="checkbox"
              name="approved"
              label="Approved"
              className="checkbox"
              component={Checkbox}
              labelclassname="checkbox-label"
            />
          </div>
        </div>
      </div>
    </div>
  </>
);

PartnerContactPersonTab.propTypes = {
  form: PropTypes.objectOf(PropTypes.any).isRequired
};

export default PartnerContactPersonTab;
