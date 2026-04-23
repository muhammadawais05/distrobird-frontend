import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useRef, useState, useEffect } from "react";

import { FORM_WITH_DIRTY_VALUES } from "../../../config/form";
import AssignablesSearch from "../../assignable/assignablesSearch";
import { integrationAssignablesToSelectOptions } from "../../../lib/object";
import updateOrganizationIntegration from "../../../actions/organizationIntegrations/updateOrganizationIntegration";
import getIntegrationAssignables from "../../../actions/organizationIntegrations/getOrganizationIntegrationAssignables";

const VisibilityModal = ({
  auth,
  online,
  disabled,
  toggleModal,
  disableIntegration,
  organizationIntegrationId,
  getIntegrationAssignables,
  updateOrganizationIntegration
}) => {
  const finalForm = useRef();
  const [fetched, setFetched] = useState(false);

  useEffect(() => {
    if (online && !fetched) {
      getIntegrationAssignables(organizationIntegrationId)
        .then((response) => {
          finalForm.current.change(
            "assignables",
            integrationAssignablesToSelectOptions(response)
          );
          setFetched(true);
        })
        .catch((error) => console.log(error));
    }
  }, [online, fetched, organizationIntegrationId, getIntegrationAssignables]);

  const onSubmit = (values) => {
    if (!online) return undefined;

    const data = {};
    if (values.assignables?.length) {
      data.assignables = values.assignables.map((item) => {
        return {
          assignable_id: item.assignable_id,
          assignable_type: item.value.split("-")[0]
        };
      });
    }

    return updateOrganizationIntegration({
      data,
      id: organizationIntegrationId
    })
      .then(toggleModal)
      .catch((err) => console.log(err));
  };

  return (
    <Form
      onSubmit={onSubmit}
      subscription={FORM_WITH_DIRTY_VALUES}
      render={({
        form,
        dirty,
        submitting,
        handleSubmit,
        hasValidationErrors
      }) => {
        finalForm.current = form;

        return (
          <form onSubmit={handleSubmit}>
            <header className="relay-modal-header">
              <div className="relay-modal-header-text">
                Assign to team or member
              </div>
              <div className="close-button" onClick={toggleModal} />
            </header>
            <div className="unlink-template-notification">
              <div className="unlink-msg-wrapper">
                <p>
                  The contacts currently being imported from stripe will only be
                  visible to you by default. Specify other team members or teams
                  to share visibility
                </p>
              </div>
            </div>
            <div className="relay-modal-body form-body no-scroll">
              <div className="input-group">
                <label className="input-label">
                  <p className="label-text">Manage Visibility</p>
                </label>
                <Field
                  multi
                  usePortal
                  clearable
                  searchable
                  auth={auth}
                  online={online}
                  loading={!fetched}
                  name="assignables"
                  className="select-option"
                  component={AssignablesSearch}
                  placeholder="Enter a team or team member"
                />
              </div>
            </div>

            <footer className="relay-modal-footer">
              <button
                type="button"
                onClick={disableIntegration}
                disabled={disabled || submitting}
                className="button is-danger left"
              >
                Disable integration
              </button>

              <button
                type="button"
                onClick={toggleModal}
                className="button is-outlined"
                disabled={submitting || disabled}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="button is-link"
                disabled={
                  !dirty ||
                  !online ||
                  disabled ||
                  submitting ||
                  hasValidationErrors
                }
              >
                Continue
              </button>
            </footer>
          </form>
        );
      }}
    />
  );
};

VisibilityModal.propTypes = {
  online: PropTypes.bool.isRequired,
  disabled: PropTypes.bool.isRequired,
  toggleModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  disableIntegration: PropTypes.func.isRequired,
  getIntegrationAssignables: PropTypes.func.isRequired,
  organizationIntegrationId: PropTypes.string.isRequired,
  updateOrganizationIntegration: PropTypes.func.isRequired
};

export default connect(null, {
  getIntegrationAssignables,
  updateOrganizationIntegration
})(VisibilityModal);
