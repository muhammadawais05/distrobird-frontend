import Router from "next/router";
import pluralize from "pluralize";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useCallback } from "react";

import RuleModal from "./modal";
import getPath from "../../../../config/url";
import DistroModal from "../../../../components/modal";
import { destroyRule } from "../../../../actions/rules";
import { formatTableDate } from "../../../../lib/dateUtil";
import updateStatus from "../../../../actions/rules/updateStatus";
import updatePrompt from "../../../../actions/prompt/updatePrompt";
import { getImageOrIcon } from "../../../../lib/resourceUtil/people";
import { dispatchOtherReplay, titleize } from "../../../../lib/object";
import generalNotification from "../../../../lib/notifications/general";
import CheckBoxSlider from "../../../../components/inputs/checkboxSlider";
import { openToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";

const RuleRow = ({
  auth,
  rule,
  online,
  member,
  canEdit,
  canDelete,
  onRuleAdd,
  openToastr,
  destroyRule,
  updatePrompt,
  updateStatus,
  onRuleDelete
}) => {
  const { id, attributes } = rule;

  const [busy, setBusy] = useState(false);
  const [openModal, setOpenModal] = useState(false);

  const closeModal = useCallback(() => setOpenModal(false), []);
  const onOpenModal = useCallback(() => setOpenModal(true), []);

  const onUpdateStatus = useCallback(
    (checked) => {
      if (!online) return;

      setBusy(true);
      const params = {
        id,
        status: checked ? "active" : "disabled"
      };
      dispatchOtherReplay(onUpdateStatus, checked);
      updateStatus(params)
        .then(onRuleAdd)
        .finally(() => setBusy(false));
    },
    [id, online, onRuleAdd, updateStatus]
  );

  const deleteWorkflow = () => {
    if (!online) return;

    setBusy(true);
    dispatchOtherReplay(deleteWorkflow);
    destroyRule(id)
      .then(() => {
        onRuleDelete(id);
        updatePrompt({ open: false });
        openToastr(
          generalNotification({
            resource: "WorkflowDeleteModal",
            notificationText: "Workflow deleted successfully."
          })
        );
      })
      .finally(() => setBusy(false));
  };

  const onDeleteWorkflow = () => {
    updatePrompt({
      open: true,
      confirmText: "Delete",
      callback: deleteWorkflow,
      headerText: `Remove ${attributes.name}`,
      disableWith: online ? undefined : "Delete",
      message: `Workflow ${attributes.name} will be removed`
    });
  };

  const onShowWorkflow = () => {
    if (!canEdit) return;

    const path = getPath("showWorkflowPath", {
      id,
      organization_id: auth.organization.attributes.slug
    }).as;
    Router.push(path);
  };

  const permissionDeniedMessage = (positionClass) => {
    return (
      <div className="upgrade-container">
        <div className={`upgrade-dropdown-content ${positionClass}`}>
          <div className="upgrade-dropdown-body">
            <p>You don’ t have permission to access this feature</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <>
      <DistroModal open={openModal} closeModal={closeModal} modalClass="create-automation-modal">
        <RuleModal auth={auth} rule={rule} online={online} afterSave={onRuleAdd} closeModal={closeModal} />
      </DistroModal>
      <div className={`campaign-block rm-margin${attributes.is_completed ? " disabled" : ""}`}>
        <a
          className="campaign-body"
          title={`View ${attributes.name}`}
          onClick={() => !attributes.is_completed && onShowWorkflow()}
        >
          <div className="level">
            <div className="level-left">
              <div className="level-item campaign-details">
                <h6 className="campaign-name">{attributes.name}</h6>
                <div className="campaign-created-due">
                  <p className="campaign-date-created-wrapper">
                    Created: <span className="campaign-date-created">{formatTableDate(attributes.created_at)}</span>
                  </p>
                  <span className="campaign-created-due-separator">—</span>
                  <p className="campaign-date-due-wrapper">
                    Run <span className="campaign-date-due">{titleize(attributes.run_mode)}</span>
                  </p>
                </div>
              </div>
              <div className="level-item campaign-stats">
                <div className="stat-number">
                  <div className="assigned-team-member-wrapper">
                    {getImageOrIcon(
                      {
                        initial: member.attributes.name[0],
                        colorCode: member.attributes.color_code,
                        imageUrl: member.attributes.picture_picture_thumbnail
                      },
                      "assigned-team-member",
                      "assigned-team-member avatar-placeholder"
                    )}
                  </div>
                </div>
                <div className="stat-type">{titleize(member.attributes.name)}</div>
              </div>
            </div>
            <div className="level-right">
              <div className="level-item campaign-stats">
                <div className="stat-number">{attributes.rule_evaluations_count}</div>
                <div className="stat-type"># {pluralize("Trigger", attributes.rule_evaluations_count)}</div>
              </div>
              <div className="level-item campaign-stats">
                <div className="stat-number">{attributes.rule_people_count}</div>
                <div className="stat-type"># Entered</div>
              </div>
            </div>
          </div>
        </a>
        <div className="campaign-footer">
          <div className="level">
            <div className="level-left">
              <div className="level-item">
                {attributes.is_completed ? (
                  <span className="status-label completed">{titleize("Completed")}</span>
                ) : (
                  <span className={`status-label ${attributes.status === "active" ? "active" : "paused"}`}>
                    {attributes.status === "disabled" ? titleize("Paused") : titleize(attributes.status)}
                  </span>
                )}
              </div>
              <div className="level-item">
                <div className="upgrade-dropdown">
                  <button
                    type="button"
                    onClick={onShowWorkflow}
                    className={`button no-margin is-small is-outlined ${!canEdit && "disabled"}`}
                    disabled={busy || !canEdit}
                  >
                    Dashboard
                  </button>
                  {!canEdit && permissionDeniedMessage("bottom")}
                </div>
              </div>
              <div className="level-item">
                <div className="upgrade-dropdown">
                  <button
                    type="button"
                    onClick={onOpenModal}
                    className={`button no-margin is-small is-outlined ${!canEdit && "disabled"}`}
                    disabled={busy || !canEdit || attributes.is_completed}
                  >
                    Edit
                  </button>
                  {(!canEdit || attributes.is_completed) && permissionDeniedMessage("bottom")}
                </div>
              </div>
            </div>
            <div className="level-right">
              <div className="level-item">
                <div className="upgrade-dropdown">
                  <button
                    type="button"
                    onClick={onDeleteWorkflow}
                    disabled={busy || !canDelete || attributes.is_completed}
                    className={`button no-margin is-small is-danger is-outlined ${!canDelete && "disabled"}`}
                  >
                    Delete
                  </button>
                  {(!canDelete || attributes.is_completed) && permissionDeniedMessage("right")}
                </div>
              </div>

              <div className="level-item">
                <div className="upgrade-dropdown">
                  <div className="toggle-block">
                    <CheckBoxSlider
                      className="check"
                      checked={attributes.status !== "disabled" && !attributes.is_completed}
                      onChange={(e) => onUpdateStatus(e.target.checked)}
                      disabled={busy || attributes.is_completed || !canEdit}
                    />
                  </div>
                  {(!canEdit || attributes.is_completed) && permissionDeniedMessage("right")}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

RuleRow.propTypes = {
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.bool.isRequired,
  canDelete: PropTypes.bool.isRequired,
  onRuleAdd: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  destroyRule: PropTypes.func.isRequired,
  updateStatus: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  onRuleDelete: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  rule: PropTypes.instanceOf(Object).isRequired,
  member: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { openToastr, updateStatus, updatePrompt, destroyRule })(RuleRow);
