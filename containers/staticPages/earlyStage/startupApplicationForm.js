import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useState, useRef, useMemo } from "react";

import getPath from "../../../config/url";
import { urlValidator } from "../../../lib/object";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import TextInput from "../../../components/inputs/textInput";
import useAppName from "../../../components/hooks/useAppName";
import EmailField from "../../../components/fields/emailField";
import SelectField from "../../../components/fields/selectField";
import NumberInput from "../../../components/inputs/numberInput";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import PhoneNumberField from "../../../components/fields/phoneNumberField";
import sendStartupApplication from "../../../actions/utilities/sendStartupApplication";

const acceleratorOptions = [
  { value: "CC Hub", label: "CC Hub" },
  { value: "FB Start", label: "FB Start" },
  { value: "Y Combinator", label: "Y Combinator" }
];

const StartupApplicationForm = ({ sendStartupApplication, asyncValidate }) => {
  const appName = useAppName();

  const heardAboutUsOption = useMemo(
    () => [
      { value: "News", label: "News" },
      { value: "Event", label: "Event" },
      { value: "Web Search", label: "Web Search" },
      { value: "Social Media", label: "Social Media" },
      { value: "Advertisement", label: "Advertisement" },
      { value: "Word Of Mouth", label: "Word Of Mouth" },
      { value: "Accelerator/VC", label: "Accelerator/VC" },
      { value: `${appName} Website`, label: `${appName} Website` }
    ],
    [appName]
  );

  const submit = (values) => {
    const params = {
      ...values,
      heard_about_us: values.heard_about_us.value,
      accelerator_program: values.accelerator_program.value
    };
    return sendStartupApplication(params).catch();
  };

  const initialValues = useRef({
    heard_about_us: heardAboutUsOption[0],
    accelerator_program: acceleratorOptions[0]
  });

  const [isAsyncValidatingEmail, setIsAsyncValidatingEmail] = useState(false);

  const setIsAsyncValidatingEmailState = (validating) => {
    if (isAsyncValidatingEmail !== validating) {
      setIsAsyncValidatingEmail(validating);
    }
  };

  const [isAsyncValidatingDirectorEmail, setIsAsyncValidatingDirectorEmail] = useState(false);

  const setIsAsyncValidatingDirectorEmailState = (validating) => {
    if (isAsyncValidatingDirectorEmail !== validating) {
      setIsAsyncValidatingDirectorEmail(validating);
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
      initialValues={initialValues.current}
      render={({ form, errors, submitting, handleSubmit, hasValidationErrors }) => {
        return (
          <form onSubmit={handleSubmit} id="startup-application-form">
            <section className="startup-application-section section-wrapper">
              <section className="content-wrapper">
                <h5 className="section-header">Apply as a Startup</h5>
                <section className="input-group">
                  <section className="single-line">
                    <section className="single-line-child">
                      <label className="input-label" htmlFor="apply-full-name">
                        <span className="label-text">Fullname</span>
                      </label>
                      <Field
                        type="text"
                        name="fullname"
                        id="apply-full-name"
                        component={TextInput}
                        className="input-text"
                        validate={(val) => (val?.trim() ? undefined : "Required")}
                      />
                    </section>
                    <section className="single-line-child">
                      <EmailField
                        validateField
                        asyncValidateField
                        change={form.change}
                        error={errors.email}
                        onBlur={onEmailBlur}
                        id="apply-work-email"
                        className="input-text"
                        labelText="Work Email"
                        placeholder="Enter email"
                        setIsAsyncValidatingState={setIsAsyncValidatingEmailState}
                      />
                    </section>
                  </section>
                </section>
                <section className="input-group">
                  <section className="single-line">
                    <section className="single-line-child">
                      <label className="input-label" htmlFor="apply-company-name">
                        <span className="label-text">Company Name</span>
                      </label>
                      <Field
                        type="text"
                        name="company_name"
                        component={TextInput}
                        className="input-text"
                        id="apply-company-name"
                        validate={(val) => (val?.trim() ? undefined : "Required")}
                      />
                    </section>
                    <section className="single-line-child">
                      <label className="input-label" htmlFor="apply-website">
                        <span className="label-text">Website</span>
                      </label>
                      <Field
                        type="text"
                        name="website"
                        id="apply-website"
                        component={TextInput}
                        className="input-text"
                        validate={(value) => {
                          if (value) {
                            return urlValidator(value) ? undefined : "Enter a valid website URL";
                          }
                          return "Required";
                        }}
                      />
                    </section>
                  </section>
                </section>
                <section className="input-group">
                  <section className="single-line">
                    <section className="single-line-child">
                      <label className="input-label" htmlFor="apply-accelerator">
                        <span className="label-text">Accelerator Program</span>
                      </label>
                      <SelectField
                        id="apply-accelerator"
                        className="select-option"
                        name="accelerator_program"
                        options={acceleratorOptions}
                      />
                    </section>
                    <section className="single-line-child">
                      <label className="input-label" htmlFor="apply-advisor-name">
                        <span className="label-text">Advisor/Program Director</span>
                      </label>
                      <Field
                        type="text"
                        name="advisor_name"
                        component={TextInput}
                        className="input-text"
                        id="apply-advisor-name"
                        validate={(val) => (val?.trim() ? undefined : "Required")}
                      />
                    </section>
                  </section>
                </section>
                <section className="input-group">
                  <section className="single-line">
                    <section className="single-line-child">
                      <EmailField
                        validateField
                        asyncValidateField
                        name="advisor_email"
                        change={form.change}
                        onBlur={onEmailBlur}
                        className="input-text"
                        id="apply-advisor-email"
                        placeholder="Enter email"
                        error={errors.advisor_email}
                        setIsAsyncValidatingState={setIsAsyncValidatingDirectorEmailState}
                        labelText="Advisor/Program Director Email"
                      />
                    </section>
                    <section className="single-line-child">
                      <PhoneNumberField
                        requiredField
                        change={form.change}
                        name="advisor_phone"
                        id="apply-advisor-phone"
                        inputClassName="input-text"
                        labelText="Advisor/Program Director Phone"
                      />
                    </section>
                  </section>
                </section>
                <section className="input-group">
                  <section className="single-line">
                    <section className="single-line-child">
                      <label className="input-label" htmlFor="apply-current-revenue">
                        <span className="label-text">Current Revenue ($)</span>
                      </label>
                      <Field
                        decimalPlaces={2}
                        name="current_revenue"
                        className="input-text"
                        component={NumberInput}
                        id="apply-current-revenue"
                        validate={(val) => (val?.trim() ? undefined : "Required")}
                      />
                    </section>
                    <section className="single-line-child">
                      <label className="input-label" htmlFor="apply-capital-raised">
                        <span className="label-text">Total Capital Raised ($)</span>
                      </label>
                      <Field
                        decimalPlaces={2}
                        name="capital_raised"
                        className="input-text"
                        component={NumberInput}
                        id="apply-capital-raised"
                        validate={(val) => (val?.trim() ? undefined : "Required")}
                      />
                    </section>
                  </section>
                </section>
                <section className="input-group">
                  <label className="input-label" htmlFor="apply-info">
                    <span className="label-text">How did you hear about {`${appName}`}?</span>
                  </label>
                  <SelectField
                    id="apply-info"
                    name="heard_about_us"
                    className="select-option"
                    options={heardAboutUsOption}
                  />
                </section>
                <section className="submit-button-wrapper">
                  <button
                    type="submit"
                    disabled={
                      submitting || isAsyncValidatingEmail || hasValidationErrors || isAsyncValidatingDirectorEmail
                    }
                    className="button is-large"
                  >
                    <span>Submit Application</span>
                  </button>
                </section>
              </section>
            </section>
          </form>
        );
      }}
    />
  );
};

StartupApplicationForm.propTypes = {
  asyncValidate: PropTypes.func.isRequired,
  sendStartupApplication: PropTypes.func.isRequired
};

export default connect(null, { sendStartupApplication, asyncValidate })(StartupApplicationForm);
