import pluralize from "pluralize";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useCallback } from "react";
import { Field, Form } from "react-final-form";

import TeamsSearch from "./teamsSearch";
import Image from "../../components/image";
import RolesSearch from "../roles/rolesSearch";
import { createTeam } from "../../actions/teams";
import EmailTagInput from "../common/emailTagInput";
import { FORM_WITH_VALUES } from "../../config/form";
import NumbersSearch from "../numbers/numbersSearch";
import TextArea from "../../components/inputs/textarea";
import generalNotification from "../../lib/notifications/general";
import tooltipIconImage from "../../public/images/tooltip-icon.svg";
import inviteTeamMembers from "../../actions/auth/inviteTeamMembers";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { parse422Errors, stripValueObject, dispatchOtherReplay } from "../../lib/object";

const TEAM_SEARCH_PARAMS = { type: "for_like_name" };
const ROLE_SEARCH_PARAMS = { type: "for_like_name" };
const NUMBER_SEARCH_PARAMS = { type: "for_like_number" };

const InviteNewMembersModal = ({
  auth,
  online,
  createTeam,
  openToastr,
  onCloseModal,
  inviteTeamMembers,
  afterInviteMember
}) => {
  const [error, setError] = useState(null);
  const [validatingEmail, setValidatingEmail] = useState(false);

  const updateErrorState = useCallback((value) => {
    setError(value);
  }, []);

  const validate = useCallback((values) => {
    const errors = {};

    if (!values?.emails?.length) errors.emails = "Add emails";

    return errors;
  }, []);

  const handleTeamChange = useCallback(
    (values, actionMeta, change) => {
      if (actionMeta.action === "select-option" || actionMeta.action === "remove-value") change("team_ids", values);
      else if (actionMeta.action === "create-option") {
        if (!online) return;

        const last = values[values.length - 1];
        createTeam({ name: last.label }).then((response) => {
          const teamIds = [];
          const obj = Object.values(response.team)[0];
          values.forEach((elem) => {
            teamIds.push(elem["__isNew__"] ? { label: obj.attributes.name, value: obj.id } : { ...elem });
          });
          change("team_ids", teamIds);
        });
      } else if (actionMeta.action === "clear") change("team_ids", null);
    },
    [createTeam, online]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      const data = stripValueObject(values);
      data.emails = values.emails.map((e) => e.name);
      dispatchOtherReplay(onSubmit, values);

      return inviteTeamMembers(data)
        .then((response) => {
          afterInviteMember?.(response);
          openToastr(
            generalNotification({
              resource: "teams",
              notificationText: `${pluralize("Invite", data.emails.length)} sent successfully`
            })
          );
          onCloseModal();
        })
        .catch((err) => {
          return parse422Errors(err, updateErrorState);
        });
    },
    [online, openToastr, onCloseModal, updateErrorState, afterInviteMember, inviteTeamMembers]
  );

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      subscription={FORM_WITH_VALUES}
      render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
        return (
          <>
            <header className="relay-modal-header">
              <div className="relay-modal-header-text">Invite team members to your organization</div>
              <div className="close-button" onClick={onCloseModal}></div>
            </header>
            <div className="relay-modal-body form-body no-scroll">
              {error && <p className="error-toast">{error.detail}</p>}
              <div className="input-group">
                <label className="input-label" htmlFor="team-member-emails">
                  <div className="label-text">Email Address</div>
                </label>
                <EmailTagInput
                  name="emails"
                  online={online}
                  change={form.change}
                  value={values.emails}
                  validatingEmail={validatingEmail}
                  setValidatingEmail={setValidatingEmail}
                />
              </div>
              <div className="input-group">
                <label className="input-label" htmlFor="team-member-role">
                  <div className="label-text">Role</div>
                </label>
                <Field
                  searchable
                  auth={auth}
                  cacheOptions
                  name="role_id"
                  online={online}
                  id="team-member-role"
                  component={RolesSearch}
                  className="select-option"
                  params={ROLE_SEARCH_PARAMS}
                />
              </div>
              <div className="input-group">
                <label className="input-label" htmlFor="team-member-msg">
                  <div className="label-text">Message (optional)</div>
                </label>
                <Field name="message" id="team-member-msg" component={TextArea} className="input-textarea" />
              </div>
              <div className="input-group">
                <label className="input-label" htmlFor="team-phone">
                  <div className="label-text">Add invitees to an existing team (optional)</div>
                </label>
                <Field
                  multi
                  usePortal
                  clearable
                  creatable
                  searchable
                  form={form}
                  auth={auth}
                  cacheOptions
                  online={online}
                  name="team_ids"
                  component={TeamsSearch}
                  params={TEAM_SEARCH_PARAMS}
                  placeholder="Team name (multi-select dropdown)"
                  onChange={(value, actionMeta) => handleTeamChange(value, actionMeta, form.change)}
                />
              </div>
              {values.emails?.length === 1 && (
                <div className="input-group">
                  <label className="input-label" htmlFor="team-assign-phone-number">
                    <div className="label-text">Assign Phone Number</div>
                    <div className="tooltip-group">
                      <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                      <div className="tooltip-content">
                        Any number you are trying to assign to the new inviting member, all the sms and calls of that
                        number will move to that new member.
                        <div className="tooltip-content-ext" />
                      </div>
                    </div>
                  </label>
                  <Field
                    multi
                    clearable
                    searchable
                    auth={auth}
                    cacheOptions
                    online={online}
                    name="number_ids"
                    component={NumbersSearch}
                    params={NUMBER_SEARCH_PARAMS}
                    placeholder="Phone number (multi-select dropdown)"
                  />
                </div>
              )}
            </div>
            <footer className="relay-modal-footer">
              <button type="button" onClick={onCloseModal} className="button is-outlined">
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                disabled={!online || submitting || validatingEmail || hasValidationErrors}
                className={`button is-link${submitting ? " is-loading-custom" : ""}`}
              >
                Send Invite
              </button>
            </footer>
          </>
        );
      }}
    />
  );
};

InviteNewMembersModal.defaultProps = {
  afterInviteMember: undefined
};

InviteNewMembersModal.propTypes = {
  afterInviteMember: PropTypes.func,
  online: PropTypes.bool.isRequired,
  createTeam: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  inviteTeamMembers: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  createTeam,
  openToastr,
  inviteTeamMembers
})(InviteNewMembersModal);
