import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import Header from "./header";
import TableRow from "./tableRow";
import getPath from "../../config/url";
import {
  EDIT_CALL_DISPOSITIONS,
  READ_CALL_DISPOSITIONS,
  CREATE_CALL_DISPOSITIONS,
  DELETE_CALL_DISPOSITIONS
} from "../../config/ability/constants";
import EmptyState from "../../components/empty";
import DistroModal from "../../components/modal";
import CallDispositionEditModal from "./editModal";
import withCheckboxes from "../hocs/withCheckboxes";
import { checkMemberCan } from "../common/can/member";
import CallDispositionCreateModal from "./createModal";
import Checkbox from "../../components/inputs/checkbox";
import updatePrompt from "../../actions/prompt/updatePrompt";
import useWithSwrPages from "../../components/swr/withSwrPages";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";
import { dispatchOtherReplay, headerHeight, tableRowHeight } from "../../lib/object";
import { getCallDispositions, destroyCallDispositions } from "../../actions/callDispositions";

const VIEW_ACTIONS = [READ_CALL_DISPOSITIONS];
const EDIT_ACTIONS = [EDIT_CALL_DISPOSITIONS];
const CREATE_ACTIONS = [CREATE_CALL_DISPOSITIONS];
const DELETE_ACTIONS = [DELETE_CALL_DISPOSITIONS];

const CallDispositionIndex = ({
  auth,
  online,
  selectAll,
  openToastr,
  updatePrompt,
  checkedItems,
  getCheckedIds,
  resetCheckboxes,
  handleSelectAll,
  organizationStat,
  getCallDispositions,
  handleCheckBoxChange,
  destroyCallDispositions
}) => {
  const infiniteLoaderRef = useRef();
  const [filterHeight, setFilterHeight] = useState(headerHeight);

  const [showEditModal, setShowEditModal] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedCallDispositionId, setSelectedCallDispositionId] = useState(null);

  const licensedToCreate = checkMemberCan({
    auth,
    actions: CREATE_ACTIONS,
    permissionType: "license"
  });
  const canView = checkMemberCan({ auth, actions: VIEW_ACTIONS });
  const canEdit = checkMemberCan({ auth, actions: EDIT_ACTIONS });
  const canCreate = checkMemberCan({ auth, actions: CREATE_ACTIONS });
  const canDelete = checkMemberCan({ auth, actions: DELETE_ACTIONS });

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id || !canView) return undefined;

    return getPath("callDispositionsPath", {
      organization_id: auth.organization.id
    }).route;
  }, [auth.organization?.id, canView]);

  useEffect(() => {
    if (showEditModal && !canEdit) {
      setSelectedCallDispositionId(null);
      setShowEditModal(false);
    }
  }, [showEditModal, canEdit]);

  useEffect(() => {
    if (showCreateModal && !canCreate) setShowCreateModal(false);
  }, [showCreateModal, canCreate]);

  const fetchOn = useCallback(() => {
    if (canView) return true;

    throw new Error("cannot view call dispositions");
  }, [canView]);

  const { data, onAdd, onDelete, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    fetchOn,
    resource: "call_disposition",
    fetcher: getCallDispositions
  });

  const callDispositionIds = useMemo(() => {
    return Object.keys(data?.call_disposition || {}).reverse();
  }, [data?.call_disposition]);

  const groupCounts = useMemo(() => {
    return callDispositionIds.length ? [callDispositionIds.length] : [];
  }, [callDispositionIds.length]);

  const afterCreateCallDisposition = useCallback(
    (response) => {
      onAdd(response);
      infiniteLoaderRef.current?.scrollToIndex(0);
    },
    [onAdd]
  );

  const closePrompt = () => updatePrompt({ open: false });

  const onDestroyCallDispositionsConfirm = () => {
    if (!online) return;

    dispatchOtherReplay(onDestroyCallDispositionsConfirm);
    const ids = getCheckedIds();
    destroyCallDispositions(ids)
      .then(() => {
        onDelete(ids);
        closePrompt();
        resetCheckboxes();
        openToastr(
          generalNotification({
            resource: "CallDispositionDeleteModal",
            notificationText: "Call dispositions deleted successfully."
          })
        );
      })
      .catch();
  };

  const handleEditModal = useCallback(() => {
    setShowEditModal(!showEditModal);
  }, [showEditModal]);

  const handleCreateModal = useCallback(() => setShowCreateModal(!showCreateModal), [showCreateModal]);

  const handleDestroyCallDispositions = () => {
    updatePrompt({
      open: true,
      headerText: "Delete call dispositions",
      disableWith: online ? undefined : "Yes",
      callback: onDestroyCallDispositionsConfirm,
      message: "Are you sure you want to destroy the selected call dispositions?"
    });
  };

  const onCheckSelectAll = useCallback(
    (e) => {
      handleSelectAll(e, callDispositionIds);
    },
    [callDispositionIds, handleSelectAll]
  );

  const onCheckBoxChange = useCallback(
    (e) => {
      handleCheckBoxChange(e, callDispositionIds);
    },
    [callDispositionIds, handleCheckBoxChange]
  );

  const renderTableRow = useCallback(
    (index) => {
      const callDisposition = data.call_disposition[callDispositionIds[index]];

      return (
        <TableRow
          index={index}
          online={online}
          canEdit={canEdit}
          onDelete={onDelete}
          canDelete={canDelete}
          showEditModal={showEditModal}
          callDisposition={callDisposition}
          setShowEditModal={setShowEditModal}
          onCheckBoxChange={onCheckBoxChange}
          checked={checkedItems.get(callDisposition.id) || selectAll}
          setSelectedCallDispositionId={setSelectedCallDispositionId}
        />
      );
    },
    [
      online,
      canEdit,
      onDelete,
      canDelete,
      selectAll,
      checkedItems,
      showEditModal,
      onCheckBoxChange,
      callDispositionIds,
      data.call_disposition
    ]
  );

  const renderCallDispositionHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">
            <Checkbox name="all" checked={selectAll} onChange={onCheckSelectAll} />
          </div>
          <div className="table-cell">Connection Status</div>
          <div className="table-cell">Outcome Type</div>
          <div className="table-cell">Disposition</div>
          <div className="table-cell">Actions</div>
        </div>
      </div>
    );
  }, [selectAll, onCheckSelectAll]);

  const renderEmptyState = useCallback(() => <EmptyState type="call-disposition" />, []);

  const renderSkeleton = useCallback((rows = 5) => {
    return <RegularTableSkeleton rows={rows} columns={5} />;
  }, []);

  const renderCreateModal = () => {
    return (
      <DistroModal open={showCreateModal} closeModal={handleCreateModal} modalClass="add-disposition-modal relay-modal">
        <CallDispositionCreateModal
          auth={auth}
          online={online}
          onCloseModal={handleCreateModal}
          handleCreateCallDisposition={afterCreateCallDisposition}
        />
      </DistroModal>
    );
  };

  const renderEditModal = () => {
    return (
      <DistroModal open={showEditModal} closeModal={handleEditModal} modalClass="add-disposition-modal relay-modal">
        <CallDispositionEditModal
          auth={auth}
          online={online}
          onCloseModal={handleEditModal}
          handleEditCallDisposition={afterCreateCallDisposition}
          callDisposition={data?.call_disposition?.[selectedCallDispositionId]}
        />
      </DistroModal>
    );
  };

  return (
    <section className="dashboard-wrapper">
      {renderEditModal()}
      {renderCreateModal()}
      <Header
        auth={auth}
        online={online}
        canCreate={canCreate}
        title="Call Disposition"
        licensedToCreate={licensedToCreate}
        handleCreateModal={handleCreateModal}
      />
      <section className="dashboard-body">
        <section className="tab-content-wrapper is-opened">
          <section className="table-options-wrapper">
            <div className="table-options-group level">
              <div className="level-left filters-section has-text people">
                <div className="level-item">
                  <p className="filter-text">Create & manage all your call dispositions.</p>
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
                  isReachingEnd={isReachingEnd}
                  contentIds={callDispositionIds}
                  fixedItemHeight={tableRowHeight}
                  renderContentRow={renderTableRow}
                  noContentRenderer={renderEmptyState}
                  loaderRef={infiniteLoaderRef.current}
                  groupContent={renderCallDispositionHeader}
                />
              </div>
            </div>
          </div>
        </section>
      </section>
      {canDelete && checkedItems.size > 0 && (
        <section className="actions-bar">
          <div className="actions-bar-bg">
            <div className="level">
              <div className="level-left">
                <div className="level-item">
                  <button type="button" className="button is-link is-rounded" onClick={handleDestroyCallDispositions}>
                    Delete
                  </button>
                </div>
                <div className="level-item selection">
                  <span>{checkedItems.size}</span>&nbsp;
                  {` of ${organizationStat.call_dispositions_count} selected`}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}
    </section>
  );
};

CallDispositionIndex.propTypes = {
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getCallDispositions: PropTypes.func.isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  destroyCallDispositions: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(
  connect(null, {
    openToastr,
    updatePrompt,
    getCallDispositions,
    destroyCallDispositions
  })(CallDispositionIndex)
);
