import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field, Form } from "react-final-form";

import { FORM_SUBSCRIPTION } from "../../../config/form";
import TextInput from "../../../components/inputs/textInput";
import EmailField from "../../../components/fields/emailField";
import sendRoiData from "../../../actions/utilities/sendRoiData";

const PricingModal = ({ onCloseModal, roiData, sendRoiData }) => {
  const onSubmit = (formValues) => {
    const data = {
      roiData,
      prospectData: formValues
    };

    sendRoiData(data).then(onCloseModal).catch();
  };

  const validate = (values) => {
    const errors = {};

    if (!values.name) {
      errors.name = "Name is required!";
    }

    if (!values.email) {
      errors.email = "Email is required!";
    }

    if (!values.company) {
      errors.company = "Company is required!";
    }

    if (!values.role) {
      errors.role = "Role is required!";
    }

    return errors;
  };

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      subscription={FORM_SUBSCRIPTION}
      render={({ hasValidationErrors, submitting, handleSubmit, form }) => (
        <form onSubmit={handleSubmit}>
          <section className="onboarding-main-wrapper">
            <section className="onboarding-form-wrapper form-body new">
              <div className="onboarding-content-form-card onboarding-modal-top">
                <h2>Get the ROI data</h2>
                <div className="input-group full-width">
                  <label className="input-label">
                    <div className="label-text">Name</div>
                  </label>
                  <div className="input-text-wrapper">
                    <Field
                      type="text"
                      name="name"
                      component={TextInput}
                      className="input-text"
                      placeholder="E.g. Manager"
                    />
                  </div>
                </div>
                <div className="input-group full-width">
                  <label className="input-label">
                    <div className="label-text">Email</div>
                  </label>
                  <div className="input-text-wrapper">
                    <EmailField
                      validateField
                      change={form.change}
                      className="input-text"
                      placeholder="E.g. johndoe@gmail.com"
                    />
                  </div>
                </div>
                <div className="input-group full-width">
                  <label className="input-label">
                    <div className="label-text">Company</div>
                  </label>
                  <div className="input-text-wrapper">
                    <Field
                      type="text"
                      name="company"
                      component={TextInput}
                      className="input-text"
                      placeholder="E.g. Tentie"
                    />
                  </div>
                </div>
                <div className="input-group full-width">
                  <label className="input-label">
                    <div className="label-text">Role</div>
                  </label>
                  <div className="input-text-wrapper">
                    <Field
                      type="text"
                      name="role"
                      component={TextInput}
                      className="input-text"
                      placeholder="E.g. Software Engineer"
                    />
                  </div>
                </div>
                <div className="button-group ">
                  <button type="button" className="button" onClick={onCloseModal}>
                    Cancel
                  </button>
                  &nbsp;
                  <button type="submit" className="button is-dark" disabled={hasValidationErrors || submitting}>
                    Continue
                  </button>
                </div>
              </div>
            </section>
          </section>
        </form>
      )}
    />
  );
};

PricingModal.propTypes = {
  sendRoiData: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  roiData: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { sendRoiData })(PricingModal);
