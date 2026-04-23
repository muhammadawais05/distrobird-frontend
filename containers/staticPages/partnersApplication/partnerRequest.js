import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRouter } from "next/router";
import { useState } from "react";
import { Form, Field } from "react-final-form";

import getPath from "../../../config/url";
import {
  teamSizeOptions,
  partnerExpertise,
  clientSizeOptions,
  partnerTypeOptions,
  partnerIntegrationOptions
} from "../../../lib/resourceUtil/partners";
import TextInput from "../../../components/inputs/textInput";
import EmailField from "../../../components/fields/emailField";
import RadioInput from "../../../components/inputs/radioInput";
import SelectField from "../../../components/fields/selectField";
import createPartner from "../../../actions/partners/createPartner";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import { DROPDOWN_STYLES, FORM_SUBSCRIPTION } from "../../../config/form";
import PhoneNumberField from "../../../components/fields/phoneNumberField";
import SelectInput from "../../../components/inputs/selectInput/selectInput";
import { urlValidator, parse422Errors, stripValueObject } from "../../../lib/object";

const PartnerRequest = ({ online, createPartner, asyncValidate }) => {
  const router = useRouter();

  const [error, setError] = useState(false);
  const [isAsyncValidatingEmail, setIsAsyncValidatingEmail] = useState(false);

  const submit = (values) => {
    const params = stripValueObject(values);
    params.has_integration_interest = values.has_integration_interest === "yes";

    return createPartner(params)
      .then((res) => {
        router.push({
          pathname: getPath("signUpPath").as,
          // NOTE: number is just a superficial padding and matches data on the backend. Changes here must happen on backend
          query: { partner_id: parseInt(res.data.data.id, 10) + 200 }
        });
      })
      .catch((err) => parse422Errors(err, setError));
  };

  const setIsAsyncValidatingEmailState = (validating) => {
    if (isAsyncValidatingEmail !== validating) {
      setIsAsyncValidatingEmail(validating);
    }
  };

  const onEmailBlur = (e, onAsyncValidation) => {
    const email = e.target.value.trim();

    // Please run async validations only if there is a text input
    if (email.length) {
      onAsyncValidation({
        asyncValidating: true
      });

      asyncValidate(getPath("validateEmail").as, { email }).then((response) => {
        if (response.valid === false) {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Enter a valid email ."
          });
        } else {
          if (response.success) {
            const asyncErrorMessage = response.response.reason?.length
              ? response.response.did_you_mean
                ? `Did you mean ${response.response.did_you_mean}`
                : "Email is invalid"
              : "";
            onAsyncValidation({
              asyncErrorMessage,
              asyncValidating: !!asyncErrorMessage
            });
          } else {
            onAsyncValidation({
              asyncValidating: true,
              asyncErrorMessage: "Sorry, we could not validate email."
            });
          }
        }
      });
    } else {
      onAsyncValidation({
        asyncErrorMessage: "",
        asyncValidating: false
      });
    }
  };

  return (
    <Form
      onSubmit={submit}
      subscription={FORM_SUBSCRIPTION}
      render={({ form, errors, submitting, handleSubmit, hasValidationErrors }) => {
        return (
          <form onSubmit={handleSubmit}>
            {error && <p className="error-toast">{error.detail}</p>}
            <div className="onboarding-input-group">
              <label htmlFor="work-email">Full name</label>
              <Field
                type="text"
                id="full-name"
                name="full_name"
                component={TextInput}
                placeholder="Dwight Shrute"
                className="onboarding-form-control"
                validate={(val) => (val?.trim() ? undefined : "Required")}
              />
            </div>

            <div className="onboarding-input-grouped">
              <div className="onboarding-half-input-wrapper">
                <label htmlFor="Email">Email</label>
                <EmailField
                  validateField
                  asyncValidateField
                  change={form.change}
                  onBlur={onEmailBlur}
                  error={errors.email}
                  className="onboarding-form-control"
                  placeholder="Ex: dwight_shrute@dunder_mifflin.com"
                  setIsAsyncValidatingState={setIsAsyncValidatingEmailState}
                />
              </div>
              <div className="onboarding-half-input-wrapper">
                <label htmlFor="Phone"> Phone </label>
                <PhoneNumberField
                  requiredField
                  name="phone_number"
                  change={form.change}
                  placeholder="Ex: 0934-434-343"
                  inputClassName="onboarding-form-control"
                />
              </div>
            </div>

            <div className="onboarding-input-group">
              <label htmlFor="work-email">Title</label>
              <Field
                id="title"
                type="text"
                name="title"
                placeholder="Title"
                component={TextInput}
                className="onboarding-form-control"
                validate={(val) => (val?.trim() ? undefined : "Required")}
              />
            </div>

            <div className="onboarding-input-grouped">
              <div className="onboarding-half-input-wrapper">
                <label htmlFor="company">Company</label>
                <Field
                  type="text"
                  name="name"
                  placeholder="Company"
                  component={TextInput}
                  className="onboarding-form-control"
                  validate={(val) => (val?.trim() ? undefined : "Required")}
                />
              </div>

              <div className="onboarding-half-input-wrapper">
                <label htmlFor="team-size">Team size</label>
                <SelectField
                  name="team_size"
                  placeholder="Team Size"
                  options={teamSizeOptions}
                  className="onboarding-form-control select"
                  validate={(value) => (value ? undefined : "A value is required")}
                />
              </div>
            </div>

            <div className="onboarding-input-group">
              <label htmlFor="work-email">Website</label>
              <Field
                type="text"
                id="work-email"
                name="website"
                component={TextInput}
                className="onboarding-form-control"
                placeholder="www.dunder-mifflin.com"
                validate={(value) => {
                  if (value) {
                    return urlValidator(value) ? undefined : "Enter a valid website URL";
                  }
                  return "Required";
                }}
              />
            </div>

            <div className="onboarding-input-grouped">
              <div className="onboarding-half-input-wrapper">
                <label htmlFor="partner">Partner type</label>
                <Field
                  name="partner_type"
                  component={SelectInput}
                  placeholder="Partner Type"
                  options={partnerTypeOptions}
                  className="onboarding-form-control select"
                  validate={(value) => (value ? undefined : "A value is required")}
                />
              </div>
              <div className="onboarding-half-input-wrapper">
                <label htmlFor="aoe">Area of expertise</label>
                <Field
                  id="aoe"
                  name="industry"
                  component={SelectInput}
                  options={partnerExpertise}
                  placeholder="Area of expertise"
                  className="onboarding-form-control select"
                  validate={(value) => (value ? undefined : "A value is required")}
                />
              </div>
            </div>
            <div className="onboarding-input-grouped">
              <div className="onboarding-input-grouped-inner">
                <label>Are you interested in building an integration with us? </label>
                <div className="onboarding-input-grouped-inner-nested">
                  {partnerIntegrationOptions.map((option) => {
                    return (
                      <div key={option.value}>
                        <Field
                          type="radio"
                          value={option.value}
                          label={option.label}
                          component={RadioInput}
                          name="has_integration_interest"
                          labelClassName="onboarding-new-label"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
            <div className="onboarding-input-group">
              <label htmlFor="client">Number of clients</label>
              <Field
                name="number_of_clients"
                component={SelectInput}
                options={clientSizeOptions}
                placeholder="Number of clients"
                className="onboarding-form-control select"
                validate={(value) => (value ? undefined : "A value is required")}
              />
            </div>
            <div className="onboarding-submit-container">
              <button
                type="submit"
                className="button is-dark"
                disabled={!online || submitting || hasValidationErrors || isAsyncValidatingEmail}
              >
                <span>Complete registration</span>
              </button>
            </div>
          </form>
        );
      }}
    />
  );
};

PartnerRequest.propTypes = {
  online: PropTypes.bool.isRequired,
  createPartner: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired
};

export default connect(null, { createPartner, asyncValidate })(PartnerRequest);
