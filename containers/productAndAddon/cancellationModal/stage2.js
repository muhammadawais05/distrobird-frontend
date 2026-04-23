import PropTypes from "prop-types";
import { Field } from "react-final-form";

import Image from "../../../components/image";
import { stringToNames } from "../../../lib/object";
import TextArea from "../../../components/inputs/textarea";
import TextInput from "../../../components/inputs/textInput";
import RadioInput from "../../../components/inputs/radioInput";
import { cancelReasons } from "../../../lib/resourceUtil/billing";
import onboardingCancelSubImage from "../../../public/images/onboarding-cancel-sub.svg";

const Stage2 = ({ auth, form, values, nextStage, hasValidationErrors, closeCancellationModal }) => {
  return (
    <div className="welcome-modal-body">
      <section className="onboarding-illustrator-wrapper">
        <Image alt="" className="onboarding-image shorter" src={onboardingCancelSubImage} />
      </section>
      <section className="onboarding-text-wrapper">
        <div className="text-content form-body">
          <div className="input-group">
            <h5 className="onboarding-header">
              {`${stringToNames(auth.user.attributes.name).firstName}, why do you want to cancel?`}
            </h5>
            <p className="onboarding-form-subheader">
              {"You actually don't? "}
              <a onClick={closeCancellationModal}>Keep my subscription</a>
            </p>
          </div>
          {cancelReasons.map((reason) => (
            <div className="input-group" key={reason.value}>
              <div className="radio-button-group y-axis">
                <div className="radio-button-wrapper">
                  <Field
                    type="radio"
                    name="cancel_reason"
                    value={reason.value}
                    label={reason.label}
                    component={RadioInput}
                    className="radio-button"
                    labelclassname="radio-button-label"
                    onChange={() => {
                      form.change("cancel_details", undefined);
                      form.change("cancel_reason", reason.value);
                    }}
                  />
                </div>
              </div>
              {values.cancel_reason === reason.value ? (
                <div className="input-sub-group offset static-input-group slide-down">
                  {reason.value === "alternative_product" ? (
                    <Field
                      name="cancel_details"
                      component={TextInput}
                      className="input-text"
                      placeholder="Product name?"
                      validate={(val) => (val ? undefined : "Required")}
                    />
                  ) : (
                    ""
                  )}
                  {["bugs", "other", "missing_feature"].includes(reason.value) ? (
                    <Field
                      component={TextArea}
                      name="cancel_details"
                      className="input-textarea"
                      placeholder="Please specify"
                      validate={(val) => (val ? undefined : "Required")}
                    />
                  ) : (
                    ""
                  )}
                  {reason.value === "complexity_issue" ? (
                    <>
                      <button className="is-fullwidth button is-link">Watch Product Demo</button>
                      <button className="is-fullwidth button is-outlined static-input-group slide-down">
                        Schedule a Live Walkthrough
                      </button>
                    </>
                  ) : (
                    ""
                  )}
                  {reason.value === "costly" ? (
                    <button className="is-fullwidth button is-link">Talk to Retention Team</button>
                  ) : (
                    ""
                  )}
                </div>
              ) : (
                ""
              )}
            </div>
          ))}
        </div>
        <footer className="relay-modal-footer">
          <button type="button" className="button is-link" onClick={closeCancellationModal}>
            Keep my subscription
          </button>
          <button
            type="button"
            className="button is-outlined"
            disabled={hasValidationErrors}
            onClick={() => !hasValidationErrors && nextStage()}
          >
            Continue
          </button>
        </footer>
      </section>
    </div>
  );
};

Stage2.propTypes = {
  nextStage: PropTypes.func.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  hasValidationErrors: PropTypes.bool.isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  closeCancellationModal: PropTypes.func.isRequired
};

export default Stage2;
