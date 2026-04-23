import PropTypes from "prop-types";
import { Field } from "react-final-form";

import TeamMember from "../teamMember";
import MembersSearch from "../../../members/membersSearch";
import TimezoneSelect from "../../../../components/fields/timezoneSelect";
import AsyncValidateTextInput from "../../../../components/fields/asyncTextInput";

const MEMBER_SEARCH_PARAMS = { type: "for_org_members_with_roles" };

const TeamForm = ({
  auth,
  team,
  error,
  change,
  values,
  online,
  submitting,
  handleSubmit,
  isValidatingName,
  validateTeamName,
  hasValidationErrors,
  triggerRemoveTeamMember,
  setAsyncValidatingState
}) => {
  return (
    <article className="campaign-details form-section  is-active">
      <form className="form-body">
        {error && <p className="error-toast">{error.detail}</p>}
        {!team?.attributes.default && (
          <div className="input-group">
            <label className="input-label" htmlFor="team-name">
              <div className="label-text">Team Name</div>
            </label>
            <AsyncValidateTextInput
              name="name"
              id="team-name"
              className="input-text"
              onBlur={validateTeamName}
              onChange={(e) => change("name", e.target.value)}
              placeholder="Ex. Marketing, Sales, Support, etc"
              setAsyncValidatingState={setAsyncValidatingState}
            />
          </div>
        )}
        <div className="input-group">
          <TimezoneSelect name="timezone" />
        </div>
        {!team?.attributes.default && (
          <div className="input-group">
            <label className="input-label" htmlFor="team-phone">
              <div className="label-text">Add team members</div>
            </label>
            <div className="input-sub-group">
              <Field
                multi
                usePortal
                searchable
                auth={auth}
                cacheOptions
                online={online}
                showValue={false}
                name="team_members"
                component={MembersSearch}
                placeholder="Search members"
                params={MEMBER_SEARCH_PARAMS}
                backspaceRemovesValue={false}
                loading={!values.team_members}
              />
            </div>
          </div>
        )}
        {values.team_members?.length ? (
          <div className="input-group">
            <label className="input-label" htmlFor="team-members">
              <div className="label-text">Members</div>
            </label>
            <div className="list-accordion">
              {[...values.team_members].reverse().map((teamMember) => (
                <TeamMember
                  team={team}
                  key={teamMember.value}
                  teamMember={teamMember}
                  triggerRemoveTeamMember={() => triggerRemoveTeamMember(teamMember)}
                />
              ))}
            </div>
          </div>
        ) : (
          ""
        )}
      </form>
      <footer className="form-footer level">
        <div className="level-left">
          <div className="level-item" />
        </div>
        <div className="level-right">
          <div className="level-item">
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!online || submitting || isValidatingName || hasValidationErrors}
              className={`next  button is-small is-rounded${submitting ? " is-loading-custom" : ""}`}
            >
              Save
            </button>
          </div>
        </div>
      </footer>
    </article>
  );
};

TeamForm.defaultProps = {
  team: undefined,
  error: undefined
};

TeamForm.propTypes = {
  error: PropTypes.string,
  change: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  team: PropTypes.instanceOf(Object),
  submitting: PropTypes.bool.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  isValidatingName: PropTypes.bool.isRequired,
  validateTeamName: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  hasValidationErrors: PropTypes.bool.isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  triggerRemoveTeamMember: PropTypes.func.isRequired,
  setAsyncValidatingState: PropTypes.func.isRequired
};

export default TeamForm;
