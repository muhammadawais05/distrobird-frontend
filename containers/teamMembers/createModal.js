import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useState } from "react";
import { Field, Form } from "react-final-form";

import MembersSearch from "../members/membersSearch";
import { FORM_SUBSCRIPTION } from "../../config/form";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import createTeamMembers from "../../actions/teamMembers/createTeamMembers";
import { parse422Errors, stripValueObject, dispatchOtherReplay } from "../../lib/object";

const CreateModal = ({ auth, team, online, openToastr, onCloseModal, createTeamMembers }) => {
  const [error, setError] = useState(null);
  const memberSearchParams = useRef({
    query: "",
    team_id: team.id,
    type: "for_members_not_in_org_team"
  });

  const updateErrorState = (value) => setError(value);

  const onSubmit = (values) => {
    if (!online) return;

    const data = stripValueObject(values);
    data.team_id = team.id;
    dispatchOtherReplay(onSubmit, values);

    createTeamMembers(data)
      .then((response) => {
        if (response) {
          openToastr(
            generalNotification({
              resource: "teams",
              notificationText: "Members were added successfully"
            })
          );
          onCloseModal();
        }
      })
      .catch((err) => {
        return parse422Errors(err, updateErrorState);
      });
  };

  const validate = (values) => {
    const errors = {};

    if (!values.member_ids) {
      errors.member_ids = "Select member(s)";
    }

    return errors;
  };

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      subscription={FORM_SUBSCRIPTION}
      render={({ handleSubmit, submitting, hasValidationErrors }) => (
        <>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Add teammates</div>
            <div className="close-button" onClick={onCloseModal}></div>
          </header>
          <div className="relay-modal-body form-body no-scroll">
            {error && <p className="error-toast">{error.detail}</p>}
            <div className="input-group">
              <label htmlFor="person-name" className="input-label for-person-name">
                <div className="label-text">Name or email address</div>
              </label>
              <Field
                multi
                clearable
                searchable
                auth={auth}
                cacheOptions
                online={online}
                name="member_ids"
                className="select-option"
                component={MembersSearch}
                placeholder="Choose Members"
                params={memberSearchParams.current}
                validate={(selected) => (selected?.length ? undefined : "Required")}
              />
            </div>
          </div>
          <footer className="relay-modal-footer">
            <button type="button" onClick={onCloseModal} className="button is-outlined">
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              className={`button is-link${submitting ? " is-loading-custom" : ""}`}
              disabled={!online || submitting || hasValidationErrors}
            >
              Add Member
            </button>
          </footer>
        </>
      )}
    />
  );
};

CreateModal.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  createTeamMembers: PropTypes.func.isRequired,
  team: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { openToastr, createTeamMembers })(CreateModal);
