import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState } from "react";
import { Form, Field } from "react-final-form";

import {
  updateOrganizationIntegration,
  destroyOrganizationIntegration
} from "../../../actions/organizationIntegrations";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import { dispatchOtherReplay } from "../../../lib/object";
import TextInput from "../../../components/inputs/textInput";

const NgpVanEditIntegrationModal = ({
  mutate,
  online,
  mutateResource,
  handleEditModal,
  organizationIntegrationData,
  updateOrganizationIntegration,
  destroyOrganizationIntegration
}) => {
  const [error, setError] = useState(null);
  const [disabled, setDisabled] = useState(false);

  const [organizationIntegration] = useState(
    Object.values(organizationIntegrationData)[0]
  );
  const [initialValues] = useState(organizationIntegration.attributes.data);

  const updateErrorState = (value) => setError(value);

  const onSubmit = (values) => {
    if (!online) return undefined;

    const data = {
      app_id: values.ngp_van_api_key,
      data: { ngp_van_app_name: values.ngp_van_app_name }
    };

    dispatchOtherReplay(onsubmit, values);
    return updateOrganizationIntegration({
      data,
      id: organizationIntegration.id
    })
      .then((response) => {
        if (response.organization_integration) {
          mutate(response.organization_integration);
          handleEditModal();
        } else {
          updateErrorState("There was an error updating your details!");
        }
      })
      .catch((err) => {
        console.log(err);
      });
  };

  const validate = (values) => {
    const errors = {};

    if (!values.ngp_van_app_name)
      errors.ngp_van_app_name = "Application Name is required!";

    if (!values.ngp_van_api_key)
      errors.ngp_van_api_key = "API Key is required!";

    return errors;
  };

  const deleteOrganizationIntegration = () => {
    if (!online) return undefined;

    setDisabled(true);

    return destroyOrganizationIntegration(organizationIntegration.id)
      .then(() => {
        mutateResource("organization_integration", organizationIntegration.id);
        setDisabled(false);
        handleEditModal();
      })
      .catch((err) => {
        console.log(err);
        setDisabled(false);
        updateErrorState("There was an error deleting your integration!");
      });
  };
  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      initialValues={initialValues}
      subscription={FORM_SUBSCRIPTION}
      render={({ handleSubmit, submitting, hasValidationErrors }) => (
        <form onSubmit={handleSubmit}>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">NGP Van Integration</div>
            <div className="close-button" onClick={handleEditModal} />
          </header>
          <div className="relay-modal-body form-body">
            {error && <p className="error-toast">{error}</p>}
            <div className="input-group">
              <label className="input-label" htmlFor="api-key">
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
              <label className="input-label" htmlFor="appplication-name">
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
            <button
              type="button"
              className="button is-danger left"
              onClick={deleteOrganizationIntegration}
              disabled={submitting || !online || disabled}
            >
              Disable Integration
            </button>
            <button
              type="button"
              onClick={handleEditModal}
              className="button is-outlined"
              disabled={submitting || disabled}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="button is-link"
              disabled={
                hasValidationErrors || submitting || !online || disabled
              }
            >
              Save
            </button>
          </footer>
        </form>
      )}
    />
  );
};

NgpVanEditIntegrationModal.propTypes = {
  online: PropTypes.bool.isRequired,
  mutate: PropTypes.func.isRequired,
  mutateResource: PropTypes.func.isRequired,
  handleEditModal: PropTypes.func.isRequired,
  updateOrganizationIntegration: PropTypes.func.isRequired,
  destroyOrganizationIntegration: PropTypes.func.isRequired,
  organizationIntegrationData: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  updateOrganizationIntegration,
  destroyOrganizationIntegration
})(NgpVanEditIntegrationModal);
