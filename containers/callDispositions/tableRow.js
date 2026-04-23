import PropTypes from "prop-types";
import { connect } from "react-redux";

import Image from "../../components/image";
import withCheckboxes from "../hocs/withCheckboxes";
import { dispatchOtherReplay } from "../../lib/object";
import { MAIN_OUTCOME_TYPES } from "../../config/call";
import Checkbox from "../../components/inputs/checkbox";
import updatePrompt from "../../actions/prompt/updatePrompt";
import generalNotification from "../../lib/notifications/general";
import editCommentImage from "../../public/images/edit-comment.svg";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { destroyCallDisposition } from "../../actions/callDispositions";
import deleteCommentRedImage from "../../public/images/delete-comment-red.svg";

const TableRow = ({
  index,
  online,
  canEdit,
  checked,
  onDelete,
  canDelete,
  openToastr,
  updatePrompt,
  showEditModal,
  callDisposition,
  setShowEditModal,
  onCheckBoxChange,
  destroyCallDisposition,
  setSelectedCallDispositionId
}) => {
  const closePrompt = () => {
    updatePrompt({ open: false });
  };

  const handleEditModal = () => {
    setShowEditModal(!showEditModal);
  };

  const onDestroyCallDispositionConfirm = () => {
    if (!online) return;

    dispatchOtherReplay(onDestroyCallDispositionConfirm);
    destroyCallDisposition(callDisposition.id)
      .then(() => {
        onDelete(callDisposition.id);
        closePrompt();
        openToastr(
          generalNotification({
            resource: "CallDispositionDeleteModal",
            notificationText: "Call disposition deleted successfully."
          })
        );
      })
      .catch();
  };

  const handleDestroyCallDisposition = () => {
    updatePrompt({
      open: true,
      headerText: "Delete call disposition",
      disableWith: online ? undefined : "Yes",
      callback: onDestroyCallDispositionConfirm,
      message: "Are you sure you want to delete the call disposition?"
    });
  };

  const onClickEditIcon = () => {
    if (!canEdit) return;

    setSelectedCallDispositionId(callDisposition.id);
    handleEditModal();
  };

  const onClickDeleteIcon = () => {
    if (!canDelete) return;

    handleDestroyCallDisposition();
  };

  return (
    <div
      key={callDisposition.id}
      className={checked ? "table-row table-rows-style selected" : "table-row table-rows-style"}
    >
      <div className="table-cell">
        <Checkbox _index={index} checked={checked} name={callDisposition.id} onChange={onCheckBoxChange} />
      </div>
      <div className="table-cell">{callDisposition.attributes.connected ? "Connected" : "Not Connected"}</div>
      <div className="table-cell">
        {MAIN_OUTCOME_TYPES[callDisposition.attributes.outcome_type]?.label
          ? MAIN_OUTCOME_TYPES[callDisposition.attributes.outcome_type]?.label
          : "--"}
      </div>
      <div className="table-cell">{callDisposition.attributes.disposition}</div>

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
              {!canEdit && (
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
              {!canDelete && (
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
  destroyCallDisposition: PropTypes.func.isRequired,
  setSelectedCallDispositionId: PropTypes.func.isRequired,
  callDisposition: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(
  connect(null, {
    openToastr,
    updatePrompt,
    destroyCallDisposition
  })(TableRow)
);
