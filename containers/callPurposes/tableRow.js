import PropTypes from "prop-types";
import { connect } from "react-redux";

import Image from "../../components/image";
import withCheckboxes from "../hocs/withCheckboxes";
import { dispatchOtherReplay } from "../../lib/object";
import Checkbox from "../../components/inputs/checkbox";
import updatePrompt from "../../actions/prompt/updatePrompt";
import { destroyCallPurpose } from "../../actions/callPurposes";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import editCommentIconImage from "../../public/images/edit-comment.svg";
import deleteCommentRedImage from "../../public/images/delete-comment-red.svg";

const TableRow = ({
  index,
  online,
  canEdit,
  checked,
  onDelete,
  canDelete,
  openToastr,
  callPurpose,
  updatePrompt,
  showEditModal,
  setShowEditModal,
  onCheckBoxChange,
  destroyCallPurpose,
  setSelectedCallPurposeId
}) => {
  const closePrompt = () => {
    updatePrompt({ open: false });
  };

  const handleEditModal = () => {
    setShowEditModal(!showEditModal);
  };

  const onDestroyCallPurposeConfirm = () => {
    if (!online) return;

    dispatchOtherReplay(onDestroyCallPurposeConfirm);
    destroyCallPurpose(callPurpose.id)
      .then(() => {
        onDelete(callPurpose.id);
        closePrompt();
        openToastr(
          generalNotification({
            resource: "CallPurposeDeleteModal",
            notificationText: "Call purpose deleted successfully."
          })
        );
      })
      .catch((error) => error);
  };

  const handleDestroyCallPurpose = () => {
    updatePrompt({
      open: true,
      headerText: "Delete call purpose",
      callback: onDestroyCallPurposeConfirm,
      disableWith: online ? undefined : "Yes",
      message: "Are you sure you want to delete the call purpose?"
    });
  };

  const onClickEditIcon = () => {
    if (!canEdit) return;

    setSelectedCallPurposeId(callPurpose.id);
    handleEditModal();
  };

  const onClickDeleteIcon = () => {
    if (!canDelete) return;

    handleDestroyCallPurpose();
  };

  return (
    <div
      key={callPurpose.id}
      className={checked ? "table-row table-rows-style selected" : "table-row table-rows-style"}
    >
      <div className="table-cell">
        <Checkbox _index={index} checked={checked} name={callPurpose.id} onChange={onCheckBoxChange} />
      </div>
      <div className="table-cell">{callPurpose.attributes.purpose}</div>
      <div className="table-cell has-options">
        <div className="table-cell-item-flex">
          <div className="table-cell-item">
            <div className={`table-button ${!canEdit && "disabled"}`}>
              <Image
                alt="Edit icon"
                className="edit"
                role="presentation"
                onClick={onClickEditIcon}
                src={editCommentIconImage}
              />
              {true && (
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

TableRow.propTypes = {
  online: PropTypes.bool.isRequired,
  checked: PropTypes.bool.isRequired,
  index: PropTypes.number.isRequired,
  canEdit: PropTypes.bool.isRequired,
  onDelete: PropTypes.func.isRequired,
  canDelete: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  showEditModal: PropTypes.bool.isRequired,
  setShowEditModal: PropTypes.func.isRequired,
  onCheckBoxChange: PropTypes.func.isRequired,
  destroyCallPurpose: PropTypes.func.isRequired,
  setSelectedCallPurposeId: PropTypes.func.isRequired,
  callPurpose: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(
  connect(null, {
    openToastr,
    updatePrompt,
    destroyCallPurpose
  })(TableRow)
);
