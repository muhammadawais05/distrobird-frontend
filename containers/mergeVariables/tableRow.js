import PropTypes from "prop-types";
import { connect } from "react-redux";

import Image from "../../components/image";
import withCheckboxes from "../hocs/withCheckboxes";
import { dispatchOtherReplay } from "../../lib/object";
import updatePrompt from "../../actions/prompt/updatePrompt";
import generalNotification from "../../lib/notifications/general";
import { updateMergeVariable } from "../../actions/mergeVariables";
import editCommentImage from "../../public/images/edit-comment.svg";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import deleteCommentRedImage from "../../public/images/delete-comment-red.svg";

const TableRow = ({
  online,
  onDelete,
  openToastr,
  updatePrompt,
  mergeVariable,
  showEditModal,
  setShowEditModal,
  updateMergeVariable,
  setSelectedMergeVariableId
}) => {
  const closePrompt = () => {
    updatePrompt({ open: false });
  };

  const handleEditModal = (id) => {
    setSelectedMergeVariableId(id);
    setShowEditModal(!showEditModal);
  };

  const onDeleteMergeVariableConfirm = (mergeVariableId) => {
    if (!online) return;

    const data = { id: mergeVariableId, status: "archived" };
    dispatchOtherReplay(onDeleteMergeVariableConfirm, mergeVariableId);
    updateMergeVariable(data)
      .then(() => {
        onDelete(mergeVariableId);
        closePrompt();
        openToastr(
          generalNotification({
            resource: "MergeVariableArchiveModal",
            notificationText: "Merge variable archived successfully."
          })
        );
      })
      .catch((err) => {
        return err;
      });
  };

  const onDeleteMergeVariable = (mergeVariableId) => {
    updatePrompt({
      open: true,
      headerText: "Archive attribute",
      callback: () => onDeleteMergeVariableConfirm(mergeVariableId),
      message: "Are you sure you want to archive this custom attributes?"
    });
  };

  return (
    <div className="table-row" key={mergeVariable.id}>
      <div className="table-cell">{mergeVariable.attributes.data_key_name}</div>
      <div className="table-cell">{mergeVariable.attributes.category} attribute</div>
      <div className="table-cell">
        {mergeVariable.attributes.fallback_value ? mergeVariable.attributes.fallback_value : "No value"}
      </div>
      <div className="table-cell">{mergeVariable.attributes.data_type}</div>
      <div className="table-cell has-options">
        <div className="table-cell-item-flex">
          <div className="table-cell-item">
            <div className="table-button">
              <Image
                alt="Edit icon"
                className="edit"
                role="presentation"
                src={editCommentImage}
                onClick={() => handleEditModal(mergeVariable.id)}
              />
            </div>
            &nbsp;&nbsp;
            <div className="table-button">
              <Image
                alt="Delete icon"
                role="presentation"
                src={deleteCommentRedImage}
                onClick={() => onDeleteMergeVariable(mergeVariable.id)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

TableRow.propTypes = {
  online: PropTypes.bool.isRequired,
  onDelete: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  showEditModal: PropTypes.bool.isRequired,
  setShowEditModal: PropTypes.func.isRequired,
  updateMergeVariable: PropTypes.func.isRequired,
  setSelectedMergeVariableId: PropTypes.func.isRequired,
  mergeVariable: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(
  connect(null, {
    openToastr,
    updatePrompt,
    updateMergeVariable
  })(TableRow)
);
