import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useRef, useCallback } from "react";

import rolesSearch from "../rolesSearch";
import { destroyRole } from "../../../actions/roles";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import { dispatchOtherReplay } from "../../../lib/object";
import generalNotification from "../../../lib/notifications/general";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";

const DestroyModal = ({ auth, role, online, openToastr, removeRole, destroyRole, onCloseModal }) => {
  const roleSearchParams = useRef({
    role_id: role.id,
    type: "for_like_name_and_not_role"
  });

  const onSubmit = useCallback(
    (values) => {
      if (!online) return;

      dispatchOtherReplay(onSubmit, values);

      const data = { id: role.id, new_role_id: values.role_id?.value };
      destroyRole(data).then(() => {
        removeRole();
        openToastr(
          generalNotification({
            resource: "roles",
            notificationText: "Role deleted successfully"
          })
        );
        onCloseModal();
      });
    },
    [openToastr, destroyRole, onCloseModal, online, removeRole, role.id]
  );

  const validate = useCallback((values) => {
    const errors = {};

    if (!values.role_id) errors.member_ids = "Select member(s)";

    return errors;
  }, []);

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      subscription={FORM_SUBSCRIPTION}
      render={({ handleSubmit, submitting, hasValidationErrors }) => (
        <form onSubmit={handleSubmit}>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Delete role</div>
            <div className="close-button" onClick={onCloseModal}></div>
          </header>
          <div className="relay-modal-body form-body no-scroll">
            <div className="unlink-template-notification adjusted">
              <div className="unlink-msg-wrapper">
                <p>
                  You are about to delete the <b>{role.attributes.name}</b> role
                </p>
              </div>
            </div>
            <div className="input-group">
              <label className="input-label" htmlFor="member-role-select">
                <div className="label-text">Reassign members in this role</div>
              </label>
              <Field
                usePortal
                searchable
                auth={auth}
                name="role_id"
                online={online}
                component={rolesSearch}
                id="team-member-select"
                className="select-option"
                params={roleSearchParams.current}
              />
            </div>
          </div>
          <footer className="relay-modal-footer">
            <button type="button" onClick={onCloseModal} className="button is-outlined">
              Cancel
            </button>
            <button
              type="submit"
              className={`button is-link${submitting ? " is-loading-custom" : ""}`}
              disabled={!online || hasValidationErrors || submitting}
            >
              Delete
            </button>
          </footer>
        </form>
      )}
    />
  );
};

DestroyModal.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  removeRole: PropTypes.func.isRequired,
  destroyRole: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  role: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  destroyRole
})(DestroyModal);
