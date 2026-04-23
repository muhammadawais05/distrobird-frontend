import PropTypes from "prop-types";
import { connect } from "react-redux";

import Image from "../../../components/image";
import { destroyTag } from "../../../actions/tags";
import withCheckboxes from "../../hocs/withCheckboxes";
import { formatTableDate } from "../../../lib/dateUtil";
import Checkbox from "../../../components/inputs/checkbox";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import { getImageOrIcon } from "../../../lib/resourceUtil/people";
import { dispatchOtherReplay, titleize } from "../../../lib/object";
import generalNotification from "../../../lib/notifications/general";
import editCommentImage from "../../../public/images/edit-comment.svg";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import deleteCommentRedImage from "../../../public/images/delete-comment-red.svg";

const TableRow = ({
  tag,
  index,
  online,
  member,
  canEdit,
  checked,
  onDelete,
  canDelete,
  openToastr,
  destroyTag,
  updatePrompt,
  toggleEditModal,
  setSelectedTagId,
  onCheckBoxChange
}) => {
  const onDestroyTagConfirm = () => {
    if (!online) return;

    dispatchOtherReplay(onDestroyTagConfirm);
    destroyTag(tag.id)
      .then(() => {
        onDelete(tag.id);
        updatePrompt({ open: false });
        openToastr(
          generalNotification({
            resource: "TagDeleteModal",
            notificationText: "Tag deleted successfully."
          })
        );
      })
      .catch((error) => error);
  };

  const handleDestroyTag = () => {
    updatePrompt({
      open: true,
      headerText: "Delete tag",
      callback: onDestroyTagConfirm,
      disableWith: online ? undefined : "Yes",
      message: "Are you sure you want to delete the tag?"
    });
  };

  const onClickEditIcon = () => {
    if (!canEdit) return;

    setSelectedTagId(tag.id);
    toggleEditModal();
  };

  const onClickDeleteIcon = () => {
    if (!canDelete) return;

    handleDestroyTag();
  };

  return (
    <div key={tag.id} className={checked ? "table-row table-rows-style selected" : "table-row table-rows-style"}>
      <div className="table-cell">
        <Checkbox name={tag.id} _index={index} checked={checked} onChange={onCheckBoxChange} />
      </div>
      <div className="table-cell">{tag.attributes.name}</div>
      <div className="table-cell">{tag.attributes.tag_type_count}</div>
      <div className="table-cell">{formatTableDate(tag.attributes.created_at)}</div>
      <div className="table-cell">
        {member && (
          <div className="table-contact-group">
            {getImageOrIcon(
              {
                initial: member.attributes.name[0],
                colorCode: member.attributes.color_code,
                imageUrl: member.attributes.picture_picture_thumbnail
              },
              "table-contact-avatar customer"
            )}
            <div className="table-contact-name">{titleize(member.attributes.name)}</div>
          </div>
        )}
      </div>
      <div className="table-cell has-options">
        <div className="table-cell-item-flex">
          <div className="table-cell-item">
            <div className={`table-button ${!canEdit && "disabled"}`}>
              <Image
                alt="Edit icon"
                className="edit"
                role="presentation"
                src={editCommentImage}
                onClick={onClickEditIcon}
              />
              {canEdit && (
                <div className="tooltip-group is-down is-left">
                  <div className="tooltip-content">
                    You are not permitted to edit.
                    <div className="tooltip-content-ext" />
                  </div>
                </div>
              )}
            </div>
            &nbsp;&nbsp;
            <div className={`table-button ${!canDelete && "disabled"}`}>
              <Image alt="Delete icon" role="presentation" onClick={onClickDeleteIcon} src={deleteCommentRedImage} />
              {canDelete && (
                <div className="tooltip-group is-down is-left">
                  <div className="tooltip-content">
                    You are not permitted to delete.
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

TableRow.defaultProps = { member: undefined };

TableRow.propTypes = {
  online: PropTypes.bool.isRequired,
  checked: PropTypes.bool.isRequired,
  index: PropTypes.number.isRequired,
  canEdit: PropTypes.bool.isRequired,
  onDelete: PropTypes.func.isRequired,
  member: PropTypes.instanceOf(Object),
  canDelete: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  toggleEditModal: PropTypes.func.isRequired,
  onCheckBoxChange: PropTypes.func.isRequired,
  setSelectedTagId: PropTypes.func.isRequired,
  tag: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(
  connect(null, {
    openToastr,
    destroyTag,
    updatePrompt
  })(TableRow)
);
