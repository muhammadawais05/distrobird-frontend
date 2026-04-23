import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import Header from "./header";
import TableRow from "./tableRow";
import getPath from "../../config/url";
import {
  EDIT_CALL_PURPOSES,
  READ_CALL_PURPOSES,
  CREATE_CALL_PURPOSES,
  DELETE_CALL_PURPOSES
} from "../../config/ability/constants";
import {
  getCallPurposes,
  createCallPurpose,
  updateCallPurpose,
  destroyCallPurposes
} from "../../actions/callPurposes/index";
import CallPurposeEditModal from "./editModal";
import EmptyState from "../../components/empty";
import DistroModal from "../../components/modal";
import CallPurposeCreateModal from "./createModal";
import withCheckboxes from "../hocs/withCheckboxes";
import { checkMemberCan } from "../common/can/member";
import Checkbox from "../../components/inputs/checkbox";
import updatePrompt from "../../actions/prompt/updatePrompt";
import useWithSwrPages from "../../components/swr/withSwrPages";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { dispatchOtherReplay, tableRowHeight } from "../../lib/object";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";

const EDIT_ACTIONS = [EDIT_CALL_PURPOSES];
const VIEW_ACTIONS = [READ_CALL_PURPOSES];
const CREATE_ACTIONS = [CREATE_CALL_PURPOSES];
const DELETE_ACTIONS = [DELETE_CALL_PURPOSES];

const CallPurposeIndex = ({
  auth,
  online,
  selectAll,
  openToastr,
  updatePrompt,
  checkedItems,
  getCheckedIds,
  handleSelectAll,
  resetCheckboxes,
  getCallPurposes,
  organizationStat,
  destroyCallPurposes,
  handleCheckBoxChange
}) => {
  const infiniteLoaderRef = useRef();

  const [showEditModal, setShowEditModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedCallPurposeId, setSelectedCallPurposeId] = useState(null);

  const canView = checkMemberCan({ auth, actions: VIEW_ACTIONS });
  const canEdit = checkMemberCan({ auth, actions: EDIT_ACTIONS });
  const canCreate = checkMemberCan({ auth, actions: CREATE_ACTIONS });
  const canDelete = checkMemberCan({ auth, actions: DELETE_ACTIONS });

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id || !canView) return undefined;

    return getPath("callPurposesPath", {
      organization_id: auth.organization.id
    }).route;
  }, [auth.organization?.id, canView]);

  useEffect(() => {
    if (showEditModal && !canEdit) {
      setSelectedCallPurposeId(null);
      setShowEditModal(false);
    }
  }, [showEditModal, canEdit]);

  useEffect(() => {
    if (showCreateModal && !canCreate) {
      setShowCreateModal(false);
    }
  }, [showCreateModal, canCreate]);

  const closePrompt = () => {
    updatePrompt({ open: false });
  };

  const onDeleteResetCheckboxes = useCallback(() => {
    resetCheckboxes();
  }, [resetCheckboxes]);

  const fetchOn = useCallback(() => {
    if (canView) return true;

    throw new Error("cannot view call purposes");
  }, [canView]);

  const { data, onAdd, onDelete, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    fetchOn,
    resource: "call_purpose",
    fetcher: getCallPurposes
  });

  const callPurposeIds = useMemo(() => {
    return Object.keys(data?.call_purpose || {}).reverse();
  }, [data?.call_purpose]);

  const groupCounts = useMemo(() => {
    return callPurposeIds.length ? [callPurposeIds.length] : [];
  }, [callPurposeIds.length]);

  const afterCreateCallPurpose = useCallback(
    (response) => {
      onAdd(response);
      infiniteLoaderRef.current?.scrollToIndex(0);
    },
    [onAdd]
  );

  const onDestroyCallPurposesConfirm = () => {
    if (!online) return;

    const ids = getCheckedIds();
    dispatchOtherReplay(onDestroyCallPurposesConfirm);
    destroyCallPurposes(ids)
      .then(() => {
        onDelete(ids);
        closePrompt();
        onDeleteResetCheckboxes();
        openToastr(
          generalNotification({
            resource: "CallPurposeDeleteModal",
            notificationText: "Call purposes deleted successfully."
          })
        );
      })
      .catch((error) => error);
  };

  const handleEditModal = useCallback(() => {
    setShowEditModal(!showEditModal);
  }, [showEditModal]);

  const handleCreateModal = useCallback(() => {
    setShowCreateModal(!showCreateModal);
  }, [showCreateModal]);

  const handleDestroyCallPurposes = () => {
    updatePrompt({
      open: true,
      headerText: "Delete call purposes",
      callback: onDestroyCallPurposesConfirm,
      disableWith: online ? undefined : "Yes",
      message: "Are you sure you want to destroy the selected call purposes?"
    });
  };

  const onCheckSelectAll = useCallback(
    (e) => {
      handleSelectAll(e, callPurposeIds);
    },
    [callPurposeIds, handleSelectAll]
  );

  const onCheckBoxChange = useCallback(
    (e) => {
      handleCheckBoxChange(e, callPurposeIds);
    },
    [callPurposeIds, handleCheckBoxChange]
  );

  const renderCallPurposesRow = useCallback(
    (index) => {
      const callPurpose = data.call_purpose[callPurposeIds[index]];

      return (
        <TableRow
          index={index}
          online={online}
          canEdit={canEdit}
          onDelete={onDelete}
          canDelete={canDelete}
          callPurpose={callPurpose}
          showEditModal={showEditModal}
          setShowEditModal={setShowEditModal}
          onCheckBoxChange={onCheckBoxChange}
          setSelectedCallPurposeId={setSelectedCallPurposeId}
          checked={checkedItems.get(callPurpose.id) || selectAll}
        />
      );
    },
    [
      online,
      canEdit,
      onDelete,
      selectAll,
      canDelete,
      checkedItems,
      showEditModal,
      callPurposeIds,
      onCheckBoxChange,
      data.call_purpose
    ]
  );

  const renderCallPurposeHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">
            <Checkbox name="all" checked={selectAll} onChange={onCheckSelectAll} />
          </div>
          <div className="table-cell">Purpose</div>
          <div className="table-cell">Actions</div>
        </div>
      </div>
    );
  }, [selectAll, onCheckSelectAll]);

  const renderSkeleton = useCallback((rows = 5) => <RegularTableSkeleton rows={rows} columns={4} />, []);

  const renderEditModal = () => {
    return (
      <DistroModal open={showEditModal} closeModal={handleEditModal} modalClass="create-tag-modal relay-modal">
        <CallPurposeEditModal
          auth={auth}
          online={online}
          onCloseModal={handleEditModal}
          handleEditCallPurpose={afterCreateCallPurpose}
          callPurpose={data?.call_purpose?.[selectedCallPurposeId]}
        />
      </DistroModal>
    );
  };

  const renderCreateModal = () => {
    return (
      <DistroModal open={showCreateModal} closeModal={handleCreateModal} modalClass="create-tag-modal relay-modal">
        <CallPurposeCreateModal
          auth={auth}
          online={online}
          onCloseModal={handleCreateModal}
          handleCreateCallPurpose={afterCreateCallPurpose}
        />
      </DistroModal>
    );
  };

  const renderEmptyState = useCallback(() => <EmptyState type="call-purpose" />, []);

  return (
    <section className="dashboard-wrapper">
      {renderEditModal()}
      {renderCreateModal()}
      <Header
        auth={auth}
        online={online}
        title="Call Purposes"
        canCreate={canCreate}
        handleCreateModal={handleCreateModal}
      />
      <section className="dashboard-body">
        <section className="tab-content-wrapper is-opened">
          <section className="table-options-wrapper">
            <div className="table-options-group level">
              <div className="level-left filters-section has-text">
                <div className="level-item">
                  <p className="filter-text">Create &amp; manage all your call purposes.</p>
                </div>
              </div>
            </div>
          </section>

          <div className="table-wrapper">
            <div className="fixed-width table is-fullwidth is-hoverable">
              <div className="table-body">
                <GroupedTable
                  loadMore={loadMore}
                  loading={isLoadingMore}
                  skeleton={renderSkeleton}
                  groupCounts={groupCounts}
                  contentIds={callPurposeIds}
                  isReachingEnd={isReachingEnd}
                  fixedItemHeight={tableRowHeight}
                  noContentRenderer={renderEmptyState}
                  loaderRef={infiniteLoaderRef.current}
                  groupContent={renderCallPurposeHeader}
                  renderContentRow={renderCallPurposesRow}
                />
              </div>
            </div>
          </div>
        </section>
      </section>
      {checkedItems.size > 0 && (
        <section className="actions-bar">
          <div className="actions-bar-bg">
            <div className="level delete-level">
              <div className="level-left del-btn-level-left">
                {canDelete && (
                  <>
                    <div className="level-item">
                      <button type="button" className="button is-link del-btn" onClick={handleDestroyCallPurposes}>
                        Delete
                      </button>
                    </div>
                    <div className="level-item selection">
                      <span>{checkedItems.size}</span>&nbsp;
                      {` of ${organizationStat.call_purposes_count} selected`}
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      )}
    </section>
  );
};

CallPurposeIndex.propTypes = {
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  getCallPurposes: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  destroyCallPurposes: PropTypes.func.isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(
  connect(null, {
    openToastr,
    updatePrompt,
    getCallPurposes,
    createCallPurpose,
    updateCallPurpose,
    destroyCallPurposes
  })(CallPurposeIndex)
);
