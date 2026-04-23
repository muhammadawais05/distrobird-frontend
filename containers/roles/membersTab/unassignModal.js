import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useRef, useCallback } from "react";

import rolesSearch from "../rolesSearch";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import addMembers from "../../../actions/roles/addMembers";
import generalNotification from "../../../lib/notifications/general";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import { doNothing, parse422Errors, dispatchOtherReplay } from "../../../lib/object";

const UnassignModal = ({ auth, role, online, member, openToastr, addMembers, removeMember, onCloseModal }) => {
  const roleSearchParams = useRef({
    role_id: role.id,
    type: "for_like_name_and_not_role"
  });

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      const data = { member_ids: [member.id], id: values.role_id?.value };

      dispatchOtherReplay(onSubmit, values);

      return addMembers(data)
        .then(() => {
          removeMember();
          openToastr(
            generalNotification({
              resource: "roles",
              notificationText: "Member removed successfully"
            })
          );
          onCloseModal();
        })
        .catch((err) => {
          return parse422Errors(err, doNothing);
        });
    },
    [addMembers, member.id, onCloseModal, online, removeMember, openToastr]
  );

  const validate = (values) => {
    const errors = {};

    if (!values.role_id) errors.role_id = "Select member(s)";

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
            <div className="relay-modal-header-text">Change member role</div>
            <div className="close-button" onClick={onCloseModal}></div>
          </header>
          <div className="relay-modal-body form-body no-scroll">
            <div className="unlink-template-notification adjusted">
              <div className="unlink-msg-wrapper">
                <p>
                  You are about to remove <b>{member.attributes.name}</b> from <b>{role.attributes.name}</b> role
                </p>
              </div>
            </div>
            <div className="input-group">
              <label className="input-label" htmlFor="member-role-select">
                <div className="label-text">Aassign new role</div>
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
              Remove
            </button>
          </footer>
        </form>
      )}
    />
  );
};

UnassignModal.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  removeMember: PropTypes.func.isRequired,
  role: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  member: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  addMembers,
  openToastr
})(UnassignModal);
