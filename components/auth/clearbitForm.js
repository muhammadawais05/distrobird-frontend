import PropTypes from "prop-types";
import { Field } from "react-final-form";

import TextInput from "../inputs/textInput";
import PhoneNumberField from "../fields/phoneNumberField";
import SelectInput from "../inputs/selectInput/selectInput";
import { ORG_TEAM_SIZE, HEARD_FROM } from "../../config/form";
import { required, isFullName } from "../../lib/resourceUtil/auth";

export default function ClearbitForm({
  change,
  values,
  disableName,
  phoneNumber,
  disableCompany,
  disableOrgSize,
  disablePhoneNumber,
  createOrganizationType
}) {
  return (
    <>
      {(createOrganizationType === "completeRegistration" || createOrganizationType === "inviteeRegistration") && (
        <div className="onboarding-input-group">
          <label htmlFor="full-name">Full name</label>
          <Field
            type="text"
            id="first-name"
            name="full_name"
            component={TextInput}
            disabled={disableName}
            placeholder="Dwight Shrute"
            className="onboarding-form-control"
            validate={(val) => (isFullName(val || "") ? undefined : "First and last names are required")}
          />
        </div>
      )}
      <div className="onboarding-input-group">
        <label htmlFor="full-name">Company name</label>
        <Field
          name="name"
          type="text"
          id="company-name"
          validate={required}
          component={TextInput}
          disabled={disableCompany}
          placeholder="Dunder Mifflin"
          className="onboarding-form-control"
        />
      </div>
      <div className="onboarding-input-grouped">
        <div>
          <label htmlFor="role">Role</label>
          <Field
            id="role"
            type="text"
            name="title"
            validate={required}
            component={TextInput}
            placeholder="Sales Rep."
            className="onboarding-form-control"
          />
        </div>
        <div>
          <label htmlFor="team-size">Team size</label>
          <Field
            type="text"
            name="org_size"
            validate={required}
            component={SelectInput}
            options={ORG_TEAM_SIZE}
            disabled={disableOrgSize}
            placeholder="Select Team Size"
            className="onboarding-form-control select"
          />
        </div>
      </div>

      <div className="onboarding-input-group">
        <label htmlFor="work-phone">Work phone</label>
        <PhoneNumberField
          requiredField
          change={change}
          name="phone_number"
          defaultValue={phoneNumber}
          disabled={disablePhoneNumber}
          inputClassName="onboarding-form-control"
        />
      </div>

      {createOrganizationType === "completeRegistration" && (
        <>
          <div className="onboarding-input-group">
            <label htmlFor="about">How did you hear about us?</label>
            <Field
              type="text"
              name="heard_from"
              options={HEARD_FROM}
              component={SelectInput}
              placeholder="How did you hear about us?"
              className="onboarding-form-control select"
              validate={(value) => (value ? undefined : "A value is required")}
            />
          </div>

          {values?.heard_from?.value === "Other" && (
            <div className="onboarding-input-group">
              <label htmlFor="others">Others? Specify</label>
              <Field
                type="text"
                name="other"
                id="other-means"
                component={TextInput}
                placeholder="Type here..."
                className="onboarding-form-control"
              />
            </div>
          )}
        </>
      )}

      <section className="input-group">
        <section className="single-line">
          <section className="single-line-child">
            <section className="input-group" />
          </section>
        </section>
      </section>
    </>
  );
}

ClearbitForm.defaultProps = {
  disableCompany: false,
  disableOrgSize: false,
  phoneNumber: undefined,
  disablePhoneNumber: false
};

ClearbitForm.propTypes = {
  phoneNumber: PropTypes.string,
  disableCompany: PropTypes.bool,
  disableOrgSize: PropTypes.bool,
  change: PropTypes.func.isRequired,
  disablePhoneNumber: PropTypes.bool,
  disableName: PropTypes.bool.isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  createOrganizationType: PropTypes.string.isRequired
};
