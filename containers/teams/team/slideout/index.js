import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRef, useState, useEffect, useCallback } from "react";

import TeamForm from "./form";
import getPath from "../../../../config/url";
import { getMembers } from "../../../../actions/members";
import { FORM_WITH_VALUES } from "../../../../config/form";
import updatePrompt from "../../../../actions/prompt/updatePrompt";
import { createTeam, updateTeam } from "../../../../actions/teams";
import asyncValidate from "../../../../actions/utilities/asyncValidate";
import generalNotification from "../../../../lib/notifications/general";
import { openToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";
import destroyTeamMember from "../../../../actions/teamMembers/destroyTeamMember";
import { getInitialValues, getTeamMembersValues } from "../../../../lib/resourceUtil/teams";
import { parse422Errors, dispatchOtherReplay, stringifyUrlAndParams } from "../../../../lib/object";
import updateOrganizationStat from "../../../../actions/reports/organizationStats/updateOrganizationStat";

const TeamSlideout = ({
  auth,
  team,
  online,
  openToastr,
  createTeam,
  updateTeam,
  getMembers,
  updatePrompt,
  closeSlideout,
  asyncValidate,
  destroyTeamMember,
  updateOrganizationStat,
  afterCreateOrUpdateTeam
}) => {
  const [error, setError] = useState();
  const [isValidatingName, setIsValidatingName] = useState(false);

  const finalForm = useRef();
  const initialValues = useRef(getInitialValues(auth.member.attributes.timezone, team));

  const setIsAsyncValidatingName = useCallback(
    (validating) => {
      if (validating !== isValidatingName) {
        setIsValidatingName(validating);
      }
    },
    [isValidatingName]
  );

  const validateTeamName = useCallback(
    (e, onAsyncValidation) => {
      const name = e.target.value.trim();
      if (name) {
        if (name === team?.attributes?.name) {
          onAsyncValidation({ asyncErrorMessage: "", asyncValidating: false });
          return;
        }

        if (!online) {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Can't validate name when offline"
          });
          return;
        }

        onAsyncValidation({ asyncValidating: true });
        const params = { name };
        if (team) params.id = team.id;
        const url = getPath("validateTeamName", {
          organization_id: auth.organization.id
        }).as;

        asyncValidate(url, params).then((response) => {
          if (response.valid) {
            onAsyncValidation({ asyncValidating: false });
          } else {
            onAsyncValidation({
              asyncValidating: true,
              asyncErrorMessage: "Name has been taken"
            });
          }
        });
      } else {
        onAsyncValidation({ asyncErrorMessage: "", asyncValidating: false });
      }
    },
    [auth, team, online, asyncValidate]
  );

  const updateErrorState = useCallback((value) => {
    setError(value);
  }, []);

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      const data = {
        name: values.name,
        timezone: values.timezone.value,
        member_ids: (values.team_members || []).map(({ value }) => value)
      };
      if (team) data.id = team.id;

      dispatchOtherReplay(onSubmit, values);

      const saveTeam = data.id ? updateTeam : createTeam;
      return saveTeam(data).then((response) => {
        if (!data.id) updateOrganizationStat(Object.values(response.organization_stat)[0].attributes);
        openToastr(
          generalNotification({
            resource: "teams",
            notificationText: `Team ${data.id ? "updated" : "created"} successfully`
          })
        );
        afterCreateOrUpdateTeam(response);
        closeSlideout();
      });
      // .catch((err) => parse422Errors(err, updateErrorState));
    },
    [
      team,
      online,
      updateTeam,
      createTeam,
      openToastr,
      closeSlideout,
      updateErrorState,
      updateOrganizationStat,
      afterCreateOrUpdateTeam
    ]
  );

  const validate = useCallback((values) => {
    const errors = {};
    if (!values.name) {
      errors.name = "Enter a name for the team";
    }
    return errors;
  }, []);

  const getTeamMembers = useCallback(() => {
    const url = stringifyUrlAndParams(
      getPath("membersPath", {
        organization_id: auth.organization.id
      }).as,
      { team_id: team.id, type: "for_in_team_with_roles" }
    );
    getMembers(url).then((response) => {
      finalForm.current.change("team_members", getTeamMembersValues(response));
    });
  }, [auth.organization.id, getMembers, team]);

  const removeTeamMember = useCallback((memberId) => {
    const { values } = finalForm.current.getState();
    finalForm.current.change(
      "team_members",
      values.team_members.filter(({ value }) => value !== memberId)
    );
  }, []);

  const deleteTeamMember = useCallback(
    (memberId) => {
      if (!online) return undefined;

      dispatchOtherReplay(deleteTeamMember, memberId);

      return destroyTeamMember({ member_id: memberId, team_id: team.id }).then((res) => {
        openToastr(
          generalNotification({
            resource: "team-members",
            notificationText: "Member removed successfully"
          })
        );
        removeTeamMember(memberId);
        afterCreateOrUpdateTeam(res);
        updatePrompt({ open: false });
      });
    },
    [online, destroyTeamMember, team?.id, openToastr, removeTeamMember, afterCreateOrUpdateTeam, updatePrompt]
  );

  const triggerRemoveTeamMember = useCallback(
    ({ name, value, saved }) => {
      if (saved) {
        updatePrompt({
          open: true,
          confirmText: "Remove",
          headerText: `Remove member from team`,
          callback: () => deleteTeamMember(value),
          disableWith: online ? undefined : "Remove",
          message: `${name} will be removed from this team`
        });
      } else {
        removeTeamMember(value);
      }
    },
    [deleteTeamMember, online, removeTeamMember, updatePrompt]
  );

  useEffect(() => {
    if (team) {
      getTeamMembers();
    }
  }, [team, getTeamMembers]);

  return (
    <>
      <header className="slideout-header level">
        <div className="level-left">
          <div className="level-item tasks-title">{team ? "Edit team" : "Create Team"}</div>
        </div>
        <div className="level-right header-action">
          <div className="close-button" onClick={closeSlideout} />
        </div>
      </header>
      <Form
        onSubmit={onSubmit}
        validate={validate}
        subscription={FORM_WITH_VALUES}
        initialValues={initialValues.current}
        render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
          finalForm.current = form;
          return (
            <TeamForm
              team={team}
              auth={auth}
              error={error}
              online={online}
              values={values}
              change={form.change}
              submitting={submitting}
              handleSubmit={handleSubmit}
              validateTeamName={validateTeamName}
              isValidatingName={isValidatingName}
              hasValidationErrors={hasValidationErrors}
              triggerRemoveTeamMember={triggerRemoveTeamMember}
              setAsyncValidatingState={setIsAsyncValidatingName}
            />
          );
        }}
      />
    </>
  );
};

TeamSlideout.defaultProps = {
  team: undefined
};

TeamSlideout.propTypes = {
  online: PropTypes.bool.isRequired,
  team: PropTypes.instanceOf(Object),
  getMembers: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  createTeam: PropTypes.func.isRequired,
  updateTeam: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  closeSlideout: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  destroyTeamMember: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  afterCreateOrUpdateTeam: PropTypes.func.isRequired
};

export default connect(null, {
  getMembers,
  openToastr,
  createTeam,
  updateTeam,
  updatePrompt,
  asyncValidate,
  destroyTeamMember,
  updateOrganizationStat
})(TeamSlideout);
