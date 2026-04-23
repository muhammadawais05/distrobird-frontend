import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState } from "react";
import { Form, Field } from "react-final-form";

import { FORM_SUBSCRIPTION } from "../../../config/form";
import { dispatchOtherReplay } from "../../../lib/object";
import TextInput from "../../../components/inputs/textInput";
import createNGPIntegration from "../../../actions/organizationIntegrations/createNGPIntegration";

const NgpVanEnableIntegration = ({
  online,
  nextStep,
  onCloseModal,
  dataToSubmit,
  integration_id,
  createNGPIntegration
}) => {
  const [error, setError] = useState(null);

  const onSubmit = async (values) => {
    if (!online) return undefined;

    const data = {
      integration_id,
      app_id: values.ngp_van_api_key,
      data: { ngp_van_app_name: values.ngp_van_app_name }
    };
    dispatchOtherReplay(onSubmit, values);
    return createNGPIntegration(data)
      .then((response) => {
        if (response.organization_integration !== undefined) {
          dataToSubmit.organizationIntegrationData = response.organization_integration;
          nextStep();
        }
      })
      .catch((err) => {
        console.log(err);
        setError("We're sorry but we can't seem to match your credentials, please try again");
      });
  };

  const validate = (values) => {
    const errors = {};
    if (!values.ngp_van_app_name) {
      errors.ngp_van_app_name = "Application Name is required!";
    }

    if (!values.ngp_van_api_key) {
      errors.ngp_van_api_key = "API Key is required!";
    }
    return errors;
  };

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      subscription={FORM_SUBSCRIPTION}
      render={({ handleSubmit, submitting, hasValidationErrors }) => (
        <form onSubmit={handleSubmit}>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">NGP Van Integration</div>
            <div className="close-button" onClick={onCloseModal} />
          </header>
          <div className="relay-modal-body form-body">
            {error && <p className="error-toast">{error}</p>}
            <div className="input-group">
              <label className="input-label" htmlFor="ngp_van_api_key">
                <div className="label-text">API Key</div>
              </label>
              <Field
                type="text"
                id="ngp_van_api_key"
                component={TextInput}
                name="ngp_van_api_key"
                className="input-text"
              />
            </div>
            <div className="input-group">
              <label className="input-label" htmlFor="ngp_van_app_name">
                <div className="label-text">Application Name</div>
              </label>
              <Field
                type="text"
                id="ngp_van_app_name"
                component={TextInput}
                className="input-text"
                name="ngp_van_app_name"
              />
            </div>
          </div>
          <footer className="relay-modal-footer">
            <button type="button" onClick={onCloseModal} className="button is-outlined">
              Cancel
            </button>
            <button type="submit" className="button is-link" disabled={hasValidationErrors || submitting || !online}>
              Save & Continue to Map Attributes
            </button>
          </footer>
        </form>
      )}
    />
  );
};

NgpVanEnableIntegration.propTypes = {
  online: PropTypes.bool.isRequired,
  nextStep: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  integration_id: PropTypes.string.isRequired,
  createNGPIntegration: PropTypes.func.isRequired,
  dataToSubmit: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { createNGPIntegration })(NgpVanEnableIntegration);
