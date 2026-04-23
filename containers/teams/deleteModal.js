import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field, Form } from "react-final-form";
import { useRef, useCallback } from "react";

import { FORM_SUBSCRIPTION } from "../../config/form";
import { dispatchOtherReplay } from "../../lib/object";
import destroyTeam from "../../actions/teams/destroyTeam";
import AssignablesSearch from "../assignable/assignablesSearch";
import updateOrganizationStat from "../../actions/reports/organizationStats/updateOrganizationStat";

const TeamDeleteModal = ({
  auth,
  online,
  afterDelete,
  destroyTeam,
  selectedTeam,
  onCloseModal,
  updateOrganizationStat
}) => {
  const initialValues = useRef({});
  const assignableParams = useRef({
    exclusions: { teams: { ids: [selectedTeam.id] } }
  });

  const submit = useCallback(
    ({ assignable }) => {
      if (!online) return;

      const params = {};
      if (assignable) {
        const assignableSplit = assignable.value.split("-");
        params.assignable_id = assignableSplit[1];
        params.assignable_type = assignableSplit[0];
      }
      const data = params;
      data.id = selectedTeam.id;

      dispatchOtherReplay(submit, { assignable });

      destroyTeam(data).then((response) => {
        updateOrganizationStat(Object.values(response.organization_stat)[0].attributes);
        afterDelete();
      });
    },
    [online, destroyTeam, afterDelete, selectedTeam.id, updateOrganizationStat]
  );

  return (
    <Form
      onSubmit={submit}
      subscription={FORM_SUBSCRIPTION}
      initialValues={initialValues.current}
      render={({ submitting, hasValidationErrors, handleSubmit }) => (
        <form onSubmit={handleSubmit}>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">{`Delete ${selectedTeam?.attributes.name} team`}</div>
            <div className="close-button" onClick={onCloseModal}></div>
          </header>
          <div className="relay-modal-body form-body no-scroll">
            <div className="delete-team-member-block">
              <div className="team-member-info">
                <div className="top-info">Emails</div>
                <div className="bottom-info">68,911</div>
              </div>
              <div className="team-member-info">
                <div className="top-info">SMS</div>
                <div className="bottom-info">234</div>
              </div>
              <div className="team-member-info">
                <div className="top-info">Calls</div>
                <div className="bottom-info">1,942</div>
              </div>
              <div className="team-member-info">
                <div className="top-info">Tasks</div>
                <div className="bottom-info">705</div>
              </div>
            </div>
            <div>&nbsp;</div>
            <div className="input-group">
              <label className="input-label">
                <div className="label-text">{"This team's conversations and content should be transferred to:"}</div>
              </label>
              <Field
                clearable
                searchable
                auth={auth}
                online={online}
                name="assignable"
                className="select-option"
                component={AssignablesSearch}
                params={assignableParams.current}
                placeholder="Enter a team or team member"
              />
            </div>
          </div>
          <footer className="relay-modal-footer">
            <button type="button" onClick={onCloseModal} className="button is-outlined">
              Cancel
            </button>
            <button type="submit" className="button is-danger" disabled={!online || submitting || hasValidationErrors}>
              Delete Account
            </button>
          </footer>
        </form>
      )}
    />
  );
};

TeamDeleteModal.propTypes = {
  online: PropTypes.bool.isRequired,
  destroyTeam: PropTypes.func.isRequired,
  afterDelete: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  selectedTeam: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updateOrganizationStat, destroyTeam })(TeamDeleteModal);
