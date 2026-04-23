import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRouter } from "next/router";
import { Form, Field } from "react-final-form";
import { useCallback, useEffect, useState } from "react";

import getPath from "../../config/url";
import DistroModal from "../../components/modal";
import { FORM_SUBSCRIPTION } from "../../config/form";
import withUser from "../../containers/hocs/withUser";
import MainLayout from "../../components/layout/dashboard";
import { doNothing, stringifyUrlAndParams } from "../../lib/object";
import AssignablesSearch from "../../containers/assignable/assignablesSearch";
import createStripeIntegration from "../../actions/organizationIntegrations/createStripeIntegration";

const Components = ({ auth, online, createStripeIntegration }) => {
  const router = useRouter();
  const {
    query: { code, scope }
  } = router;

  const [open, setOpen] = useState(false);
  const toggleModal = useCallback(() => setOpen(!open), [open]);

  useEffect(() => {
    if (!open && code && online && auth.organization && scope === "read_write") {
      toggleModal();
    }
  }, [code, auth.organization, scope, online, toggleModal, open]);

  const onSubmit = (values) => {
    if (!online) return undefined;

    const params = {
      code,
      grant_type: "authorization_code"
    };

    if (values.assignables)
      params.assignables = values.assignables.map((item) => {
        return {
          assignable_id: item.id,
          assignable_type: item.value.split("-")[0]
        };
      });

    return createStripeIntegration(params)
      .then(({ organization_slug, integration_id, integration_slug }) => {
        router.replace(
          stringifyUrlAndParams(
            getPath("integrationPath", {
              integration_slug,
              organization_id: organization_slug
            }).as,
            { integration_id }
          )
        );
      })
      .catch(doNothing);
  };

  const renderVisibilityModal = () => {
    return (
      <DistroModal open={open} closeModal={doNothing} modalClass="assign-number-modal relay-modal">
        <Form
          onSubmit={onSubmit}
          subscription={FORM_SUBSCRIPTION}
          render={({ submitting, handleSubmit, hasValidationErrors }) => (
            <form onSubmit={handleSubmit}>
              <header className="relay-modal-header">
                <div className="relay-modal-header-text">Assign to team or member</div>
              </header>
              <div className="unlink-template-notification">
                <div className="unlink-msg-wrapper">
                  <p>
                    The contacts currently being imported from stripe will only be visible to you by default. Specify
                    other team members or teams to share visibility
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
                    name="assignables"
                    className="select-option"
                    component={AssignablesSearch}
                    placeholder="Enter a team or team member"
                  />
                </div>
              </div>

              <footer className="relay-modal-footer">
                <button
                  type="submit"
                  className="button is-link"
                  disabled={submitting || !online || hasValidationErrors}
                >
                  Continue
                </button>
              </footer>
            </form>
          )}
        />
      </DistroModal>
    );
  };

  return (
    <MainLayout auth={auth} title="Stripe Integration" online={online}>
      {renderVisibilityModal()}
      <section className="dashboard-body">
        <section className="settings tab-content-wrapper is-opened" />
      </section>
    </MainLayout>
  );
};

Components.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  createStripeIntegration: PropTypes.func.isRequired
};

export default connect(null, { createStripeIntegration })(withUser(Components));
