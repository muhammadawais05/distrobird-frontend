import Link from "next/link";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useCallback } from "react";

import getPath from "../../../config/url";
import Image from "../../../components/image";
import { checkMemberCan } from "../../common/can/member";
import Checkbox from "../../../components/inputs/checkbox";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import { getImageOrIcon } from "../../../lib/resourceUtil/people";
import editCommentImage from "../../../public/images/edit-comment.svg";
import { DELETE_NUMBER_GROUPS } from "../../../config/ability/constants";
import getNumberGroups from "../../../actions/numberGroups/getNumberGroups";
import deleteCommentRedImage from "../../../public/images/delete-comment-red.svg";
import destroyNumberGroup from "../../../actions/numberGroups/destroyNumberGroup";
import updateOrganizationStat from "../../../actions/reports/organizationStats/updateOrganizationStat";

const DELETE_ACTIONS = [DELETE_NUMBER_GROUPS];

const TableRow = ({
  auth,
  index,
  online,
  selectAll,
  assignable,
  numberGroup,
  checkedItems,
  updatePrompt,
  numbersCount,
  toggleEditModal,
  onCheckBoxChange,
  destroyNumberGroup,
  removeNumberGroups,
  canEditNumberGroups,
  updateOrganizationStat,
  setSelectedNumberGroupId
}) => {
  const canDeleteNumberGroups = useMemo(
    () =>
      checkMemberCan({
        auth,
        actions: DELETE_ACTIONS
      }),
    [auth]
  );

  const handleEditIconClick = useCallback(() => {
    setSelectedNumberGroupId(numberGroup.id);
    toggleEditModal();
  }, [numberGroup.id, setSelectedNumberGroupId, toggleEditModal]);

  const onDeleteConfirm = useCallback(() => {
    if (!online) return;

    destroyNumberGroup(numberGroup.id)
      .then((response) => {
        updateOrganizationStat(response.data.data.attributes);
        removeNumberGroups(numberGroup.id);
        updatePrompt({ open: false });
      })
      .catch((err) => {
        console.log("err deleting number groups", err);
      });
  }, [online, destroyNumberGroup, numberGroup.id, updateOrganizationStat, removeNumberGroups, updatePrompt]);

  const handleDeleteClick = useCallback(() => {
    updatePrompt({
      open: true,
      callback: onDeleteConfirm,
      headerText: "Delete number group",
      disableWith: online ? undefined : "Yes",
      message: `Are you sure you want to delete the number group? All numbers will be reassigned to the General team.`
    });
  }, [onDeleteConfirm, online, updatePrompt]);

  return (
    <div key={numberGroup.id} className={`table-row ${checkedItems.get(numberGroup.id) ? "selected" : ""}`}>
      <div className="table-cell">
        <Checkbox
          _index={index}
          name={numberGroup.id}
          onChange={onCheckBoxChange}
          disabled={numberGroup.attributes.status !== "active"}
          checked={numberGroup.attributes.status !== "active" ? false : checkedItems.get(numberGroup.id) || selectAll}
        />
      </div>
      <div className="table-cell">
        <Link
          href={
            getPath("showNumberGroupPath", {
              id: numberGroup.id,
              organization_id: auth.organization.attributes.slug
            }).as
          }
        >
          <a className="table-icon-desc">
            {numberGroup.attributes.name}
            {numberGroup.attributes.status === "active" ? "" : ` -- ${numberGroup.attributes.status}`}
          </a>
        </Link>
      </div>
      <div className="table-cell">
        <div className="table-contact-group">
          {getImageOrIcon(
            {
              initial: assignable.attributes.name[0],
              colorCode: assignable.attributes.color_code,
              imageUrl: assignable.attributes.picture_picture_thumbnail
            },
            "table-contact-avatar team",
            "table-contact-avatar team avatar-placeholder"
          )}
          <span className="table-contact-name">{assignable.attributes.name || "--"}</span>
        </div>
      </div>
      <div className="table-cell">
        {numbersCount} number{numbersCount === 1 ? "" : "s"}
      </div>
      <div className="table-cell has-options">
        <div className="table-cell-item-flex">
          <div className="table-cell-item">
            <div
              aria-haspopup="true"
              onClick={!canEditNumberGroups ? null : () => handleEditIconClick()}
              className={`table-button ${!canEditNumberGroups ? "disabled" : ""}`}
            >
              <Image alt="edit" className="edit" src={editCommentImage} />
              {!canEditNumberGroups && (
                <div className="tooltip-group is-down is-left">
                  <div className="tooltip-content">
                    You are not permitted to edit this number group
                    <div className="tooltip-content-ext" />
                  </div>
                </div>
              )}
            </div>
            &nbsp;&nbsp;
            <div
              aria-haspopup="true"
              onClick={!canDeleteNumberGroups ? null : () => handleDeleteClick()}
              className={`table-button ${!canDeleteNumberGroups ? "disabled" : ""}`}
            >
              <Image alt="delete" src={deleteCommentRedImage} />
              {!canDeleteNumberGroups && (
                <div className="tooltip-group is-down is-left">
                  <div className="tooltip-content">
                    You are not permitted to delete this number group
                    <div className="tooltip-content-ext" />
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

TableRow.propTypes = {
  online: PropTypes.bool.isRequired,
  index: PropTypes.number.isRequired,
  selectAll: PropTypes.bool.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  numbersCount: PropTypes.number.isRequired,
  toggleEditModal: PropTypes.func.isRequired,
  onCheckBoxChange: PropTypes.func.isRequired,
  destroyNumberGroup: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  removeNumberGroups: PropTypes.func.isRequired,
  canEditNumberGroups: PropTypes.bool.isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  assignable: PropTypes.instanceOf(Object).isRequired,
  setSelectedNumberGroupId: PropTypes.func.isRequired,
  numberGroup: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updatePrompt, getNumberGroups, destroyNumberGroup, updateOrganizationStat })(TableRow);
