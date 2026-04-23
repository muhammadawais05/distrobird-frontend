import Router from "next/router";
import pluralize from "pluralize";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useCallback } from "react";

import getPath from "../../../../config/url";
import { numberWithCommas2 } from "../../../../lib/number";
import { checkMemberCan } from "../../../common/can/member";
import { getImageOrIcon } from "../../../../lib/resourceUtil/people";
import { formatTableDateWithSlashes } from "../../../../lib/dateUtil";
import updateStatus from "../../../../actions/sequences/updateStatus";
import { dispatchOtherReplay, titleize } from "../../../../lib/object";
import { sequenceStatus } from "../../../../lib/resourceUtil/campaign";
import generalNotification from "../../../../lib/notifications/general";
import CheckBoxSlider from "../../../../components/inputs/checkboxSlider";
import { openToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";
import { EDIT_SEQUENCES, DELETE_SEQUENCES } from "../../../../config/ability/constants";

const EDIT_ACTIONS = [EDIT_SEQUENCES];
const DELETE_ACTIONS = [DELETE_SEQUENCES];

const SequenceRow = ({
  auth,
  member,
  online,
  onEdit,
  sequence,
  openToastr,
  updateStatus,
  filterStatus,
  onSequenceAdd,
  onSequenceDelete
}) => {
  const { id, attributes } = sequence;
  const [busy, setBusy] = useState(false);

  const canEdit = checkMemberCan({ auth, actions: EDIT_ACTIONS });
  const canDelete = checkMemberCan({ auth, actions: DELETE_ACTIONS });

  const onEditClick = useCallback(() => onEdit(id), [id, onEdit]);

  const onUpdateStatus = useCallback(
    (checked) => {
      if (!online) return;

      setBusy(true);
      const params = {
        id,
        status: attributes.status === "disabled" ? "active" : "disabled"
      };
      dispatchOtherReplay(onUpdateStatus, checked);
      updateStatus(params)
        .then((res) => {
          const record = Object.values(res.sequence)[0];
          if (
            !filterStatus ||
            filterStatus === record.attributes.status ||
            (filterStatus === "scheduled" && record.attributes.status === "active")
          ) {
            onSequenceAdd(res);
          } else {
            onSequenceDelete(id);
          }
          openToastr(
            generalNotification({
              resource: "sequences",
              notificationText: `Sequence ${params.status === "disabled" ? "disabled" : "activated"} successfully`
            })
          );
        })
        .finally(() => setBusy(false));
    },
    [attributes.status, id, onSequenceAdd, onSequenceDelete, online, openToastr, updateStatus, filterStatus]
  );

  const deleteSequence = useCallback(() => {}, []);

  const onShowSequence = useCallback(() => {
    if (!canEdit || !sequence.attributes.ready_to_start) return;

    const path = getPath("showSequencePath", {
      id,
      organization_id: auth.organization.attributes.slug
    }).as;
    Router.push(path);
  }, [sequence.attributes.ready_to_start, auth.organization.attributes.slug, canEdit, id]);

  const calculateExitedPercentage = useCallback(() => {
    if (attributes.audiences_count && attributes.exited_audiences_count) {
      return (attributes.exited_audiences_count / attributes.audiences_count) * 100.0;
    }
    return 0;
  }, [attributes.audiences_count, attributes.exited_audiences_count]);

  const statusObj = sequenceStatus(sequence);

  return (
    <div className={`campaign-block rm-margin${attributes.status === "disabled" ? " disabled" : ""}`}>
      <a onClick={onShowSequence} className="campaign-body" title={`View ${attributes.name}`}>
        <div className="level">
          <div className="level-left">
            <div className="level-item campaign-details">
              <h6 className="campaign-name">{attributes.name}</h6>
              <div className="campaign-created-due">
                <p className="campaign-date-created-wrapper">
                  Created:{" "}
                  <span className="campaign-date-created">{formatTableDateWithSlashes(attributes.created_at)}</span>
                </p>
                {attributes.start_at ? (
                  <>
                    <span className="campaign-created-due-separator">—</span>
                    <p className="campaign-date-due-wrapper">
                      Due: <span className="campaign-date-due">{formatTableDateWithSlashes(attributes.start_at)}</span>
                    </p>
                  </>
                ) : null}
              </div>
              <div className="progress-bar-wrapper">
                <span className="progress-bar-label">{`${Math.round(calculateExitedPercentage())}%`}</span>
                <progress max="100" className="progress is-small" value={calculateExitedPercentage()} />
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
              <div className="stat-number">{numberWithCommas2(attributes.audiences_count)}</div>
              <div className="stat-type">{pluralize("Audience", attributes.audiences_count)}</div>
            </div>
            <div className="level-item campaign-stats">
              <div className="stat-number">{numberWithCommas2(attributes.excluded_count)}</div>
              <div className="stat-type">Exclusions</div>
            </div>
            <div className="level-item campaign-stats">
              <div className="stat-number">{numberWithCommas2(attributes.exited_audiences_count)}</div>
              <div className="stat-type">Exited</div>
            </div>
            <div className="level-item campaign-stats">
              <div className="stat-number">{numberWithCommas2(attributes.steps_count)}</div>
              <div className="stat-type">{pluralize("Step", attributes.steps_count)}</div>
            </div>
            <div className="level-item campaign-stats">
              <div className="stat-number">
                {numberWithCommas2(
                  Math.ceil(attributes.total_delay < 24 ? attributes.total_delay : attributes.total_delay / 24.0)
                )}
              </div>
              <div className="stat-type">
                {pluralize(
                  attributes.total_delay < 24 ? "Hour" : "Day",
                  Math.ceil(attributes.total_delay < 24 ? attributes.total_delay : attributes.total_delay / 24.0)
                )}
              </div>
            </div>
          </div>
        </div>
      </a>
      <div className="campaign-footer">
        <div className="level">
          <div className="level-left">
            <div className="level-item">
              <span className={`status-label ${statusObj.className}`}>{statusObj.label}</span>
            </div>
            {canEdit && sequence.attributes.ready_to_start && (
              <div className="level-item">
                <button type="button" disabled={busy} onClick={onShowSequence} className="button is-small is-outlined">
                  Dashboard
                </button>
              </div>
            )}
            <div className="level-item">
              <button type="button" disabled={busy} onClick={onEditClick} className="button is-small is-outlined">
                {sequence.attributes.ready_to_start ? "Edit" : "Finish setup"}
              </button>
            </div>
          </div>
          <div className="level-right">
            {canDelete && (
              <div className="level-item">
                <button
                  type="button"
                  disabled={busy}
                  onClick={deleteSequence}
                  className="button is-small is-outlined is-danger"
                >
                  Delete
                </button>
              </div>
            )}
            {attributes.status !== "draft" && canEdit && (
              <div className="level-item">
                <div className="toggle-block">
                  <CheckBoxSlider
                    disabled={busy}
                    className="check"
                    onChange={onUpdateStatus}
                    checked={attributes.status !== "disabled"}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

SequenceRow.defaultProps = {
  filterStatus: undefined
};

SequenceRow.propTypes = {
  filterStatus: PropTypes.string,
  online: PropTypes.bool.isRequired,
  onEdit: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  updateStatus: PropTypes.func.isRequired,
  onSequenceAdd: PropTypes.func.isRequired,
  onSequenceDelete: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  member: PropTypes.instanceOf(Object).isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { openToastr, updateStatus })(SequenceRow);
