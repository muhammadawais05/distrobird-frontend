import Link from "next/link";
import pluralize from "pluralize";
import PropTypes from "prop-types";

import getPath from "../../config/url";
import Image from "../../components/image";
import { checkMemberCan } from "../common/can/member";
import { getImageOrIcon } from "../../lib/resourceUtil/people";
import editCommentImage from "../../public/images/edit-comment.svg";
import { DELETE_TEAMS, EDIT_TEAMS } from "../../config/ability/constants";
// import deleteCommentRedImage from "../../public/images/delete-comment-red.svg";

const EDIT_ACTIONS = [EDIT_TEAMS];
const DELETE_ACTIONS = [DELETE_TEAMS];

const TeamRow = ({ auth, index, team, member, triggerEditTeam, handleDeleteModal }) => {
  const canDelete = checkMemberCan({
    auth,
    record: team,
    actions: DELETE_ACTIONS
  });
  const canEdit = checkMemberCan({ auth, actions: EDIT_ACTIONS, record: team });

  return (
    <div className="table-row" key={team.id}>
      <div className="table-cell">{index + 1}</div>
      <div className="table-cell">
        <div className="table-contact-group">
          <div
            className="list-accordion-avatar ist-accordion-avatar-sm"
            style={{ backgroundColor: team.attributes.color_code }}
          >
            {team.attributes.name[0]}
          </div>
          <Link
            {...getPath("teamPath", {
              id: team.id,
              organization_id: auth.organization.attributes.slug
            })}
          >
            <a className="table-contact-name">{`${team.attributes.name}${
              team.attributes.default ? " (Default)" : ""
            }`}</a>
          </Link>
        </div>
      </div>
      <div className="table-cell">
        <div className="table-contact-group">
          {getImageOrIcon({
            initial: member.attributes.name[0],
            colorCode: member.attributes.color_code,
            imageUrl: member.attributes.profile_picture_thumbnail
          })}
          <Link
            {...getPath("showMemberPath", {
              id: member.id,
              organization_id: auth.organization.attributes.slug
            })}
          >
            <a className="table-contact-name">{member.attributes.name}</a>
          </Link>
        </div>
      </div>
      <div className="table-cell">{pluralize("member", team.attributes.team_members_count, true)}</div>
      <div className="table-cell has-options">
        <div className="table-cell-item-flex">
          <div className="table-cell-item">
            <div
              aria-haspopup="true"
              onClick={() => triggerEditTeam(team)}
              className={`table-button${canEdit ? "" : " disabled"}`}
            >
              <Image alt="edit" className="edit" src={editCommentImage} />
              {!canEdit && (
                <div className="tooltip-group is-down is-left">
                  <div className="tooltip-content">
                    You are not permitted to edit this team
                    <div className="tooltip-content-ext" />
                  </div>
                </div>
              )}
            </div>
            {/* &nbsp;&nbsp;
            {!team.attributes.default && (
              <div
                aria-haspopup="true"
                onClick={() => handleDeleteModal(team.id)}
                className={`table-button${canDelete ? "" : " disabled"}`}
              >
                <Image alt="delete" src={deleteCommentRedImage} />
                {!canDelete && (
                  <div className="tooltip-group is-down is-left">
                    <div className="tooltip-content">
                      You are not permitted to delete this team
                      <div className="tooltip-content-ext" />
                    </div>
                  </div>
                )}
              </div>
            )} */}
          </div>
        </div>
      </div>
    </div>
  );
};

TeamRow.propTypes = {
  index: PropTypes.number.isRequired,
  triggerEditTeam: PropTypes.func.isRequired,
  handleDeleteModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  team: PropTypes.instanceOf(Object).isRequired,
  member: PropTypes.instanceOf(Object).isRequired
};

export default TeamRow;
