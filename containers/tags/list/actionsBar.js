import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useCallback } from "react";

import MemberCan from "../../common/can/member";
import { destroyTags } from "../../../actions/tags";
import { dispatchOtherReplay } from "../../../lib/object";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import { DELETE_TAGS } from "../../../config/ability/constants";
import generalNotification from "../../../lib/notifications/general";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";

const DELETE_ACTIONS = [DELETE_TAGS];

const ActionsBar = ({
  auth,
  online,
  openToastr,
  removeTags,
  destroyTags,
  updatePrompt,
  checkedItems,
  getCheckedIds,
  organizationStat
}) => {
  const onBulkDeleteConfirm = useCallback(() => {
    if (!online) return;

    const ids = getCheckedIds();
    dispatchOtherReplay(onBulkDeleteConfirm);
    destroyTags(ids)
      .then(() => {
        removeTags(ids);
        updatePrompt({ open: false });
        openToastr(
          generalNotification({
            resource: "TagDeleteModal",
            notificationText: "Tags deleted successfully."
          })
        );
      })
      .catch((error) => error);
  }, [destroyTags, getCheckedIds, online, openToastr, removeTags, updatePrompt]);

  const handleBulkDeleteClick = () => {
    updatePrompt({
      open: true,
      headerText: "Delete tags",
      callback: onBulkDeleteConfirm,
      disableWith: online ? undefined : "Yes",
      message: "Are you sure you want to destroy the selected tags?"
    });
  };

  return (
    <>
      {checkedItems.size > 0 ? (
        <section className="actions-bar">
          <div className="actions-bar-bg">
            <div className="level">
              <div className="level-left">
                <MemberCan auth={auth} actions={DELETE_ACTIONS}>
                  {(allowed) =>
                    allowed && (
                      <div className="level-item">
                        <button type="button" onClick={handleBulkDeleteClick} className="button is-link del-btn">
                          Delete
                        </button>
                      </div>
                    )
                  }
                </MemberCan>
                <div className="level-item selection">
                  <span>{checkedItems.size}</span>&nbsp;
                  {` of ${organizationStat.tags_count} selected`}
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </>
  );
};

ActionsBar.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  removeTags: PropTypes.func.isRequired,
  destroyTags: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  destroyTags,
  updatePrompt
})(ActionsBar);
