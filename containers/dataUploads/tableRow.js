import dayjs from "dayjs";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo } from "react";

import Image from "../../components/image";
import updatePrompt from "../../actions/prompt/updatePrompt";
import { destroyDataUpload } from "../../actions/dataUploads";
import { dispatchOtherReplay, titleize } from "../../lib/object";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import deleteCommentRedImage from "../../public/images/delete-comment-red.svg";

const TableRow = ({ online, onDelete, openToastr, dataUpload, updatePrompt, openErrorSlide, destroyDataUpload }) => {
  const onDestroyDataUploadConfirm = (id) => {
    if (!online) return;

    dispatchOtherReplay(onDestroyDataUploadConfirm, id);
    destroyDataUpload(id)
      .then(() => {
        onDelete(id);
        updatePrompt({ open: false });
        openToastr(
          generalNotification({
            resource: "ImportHistoryDeleteModal",
            notificationText: "Import history deleted successfully."
          })
        );
      })
      .catch((error) => error);
  };

  const handleDelete = (id) => {
    updatePrompt({
      open: true,
      headerText: "Delete import history",
      disableWith: online ? undefined : "Yes",
      callback: () => onDestroyDataUploadConfirm(id),
      message: "Are you sure you want to destroy the uploaded file?"
    });
  };

  const canDelete = () => ["Completed", "Failed"].includes(titleize(dataUpload.attributes.status));

  const onClickDeleteIcon = (id) => {
    if (!canDelete()) return;

    handleDelete(id);
  };

  const totalErrorCount = useMemo(() => {
    if (dataUpload.attributes.header_error) return parseInt(dataUpload.attributes.row_errors_count, 10) + 1;
    return dataUpload.attributes.row_errors_count;
  }, [dataUpload.attributes.header_error, dataUpload.attributes.row_errors_count]);

  return (
    <div
      key={dataUpload.id}
      role="presentation"
      className="table-row"
      onClick={() => totalErrorCount > 0 && openErrorSlide(dataUpload.id)}
    >
      <div className="table-cell">{dayjs(dataUpload.attributes.created_at).format("MMMM DD, YYYY")}</div>
      <div className="table-cell">{dataUpload.attributes.filename}</div>
      <div className="table-cell">{dataUpload.attributes.import_count}</div>
      <div className="table-cell">{dataUpload.attributes.processing || "-"}</div>
      <div className="table-cell">
        <div className={`table-label ${titleize(dataUpload.attributes.status) === "Failed" && "red"}`}>
          {titleize(dataUpload.attributes.status)}
        </div>
      </div>
      <div className="table-cell">{totalErrorCount}</div>

      <div className="table-cell has-options">
        <div className="table-cell-item-flex">
          <div className="table-cell-item">
            <div
              role="presentation"
              onClick={(e) => e.stopPropagation()}
              className={`table-button ${!canDelete() && "disabled"}`}
            >
              <Image
                alt="Delete icon"
                role="presentation"
                src={deleteCommentRedImage}
                onClick={() => onClickDeleteIcon(dataUpload.id)}
              />
              {!canDelete() && (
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
  onDelete: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  openErrorSlide: PropTypes.func.isRequired,
  destroyDataUpload: PropTypes.func.isRequired,
  dataUpload: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  updatePrompt,
  destroyDataUpload
})(TableRow);
