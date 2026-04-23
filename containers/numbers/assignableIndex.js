import PropTypes from "prop-types";
import { connect } from "react-redux";
import { withRouter } from "next/router";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import getPath from "../../config/url";
import Image from "../../components/image";
import getModel from "../../config/modelMap";
import Portal from "../../components/portal";
import EmptyState from "../../components/empty";
import DistroModal from "../../components/modal";
import { formatTableDate } from "../../lib/dateUtil";
import { checkMemberCan } from "../common/can/member";
import AssignNumbersModal from "./assignNumbersModal";
import SuspenseComponent from "../../components/suspense";
import getNumbers from "../../actions/numbers/getNumbers";
import updatePrompt from "../../actions/prompt/updatePrompt";
import updateNumbers from "../../actions/numbers/updateNumbers";
import useWithSwrPages from "../../components/swr/withSwrPages";
import LineSkeleton from "../../components/skeletons/common/line";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import deleteCommentRedImage from "../../public/images/delete-comment-red.svg";
import { ASSIGN_OR_UNASSIGN_NUMBERABLES } from "../../config/ability/constants";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";
import { tableRowHeight, dispatchOtherReplay, headerHeight, tabsHeight } from "../../lib/object";

const ASSIGN_ACTIONS = [ASSIGN_OR_UNASSIGN_NUMBERABLES];

const AssignableIndex = ({
  auth,
  online,
  isDefault,
  assignable,
  getNumbers,
  updatePrompt,
  updateNumbers,
  assignableType,
  canViewAssignable,
  headerActionsNodeId
}) => {
  const infiniteLoaderRef = useRef();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [filterHeight, setFilterHeight] = useState(headerHeight + tabsHeight);

  const toggleIsAddModalOpen = useCallback(() => setIsAddModalOpen(!isAddModalOpen), [isAddModalOpen]);

  const canAssign = useMemo(
    () =>
      checkMemberCan({
        auth,
        record: assignable,
        actions: ASSIGN_ACTIONS
      }),
    [assignable, auth]
  );

  useEffect(() => {
    if (isAddModalOpen && !canAssign) toggleIsAddModalOpen();
  }, [canAssign, isAddModalOpen, toggleIsAddModalOpen]);

  const baseUrl = useMemo(() => {
    if (auth.organization && canViewAssignable && assignable) {
      return getPath("numbersPath", {
        organization_id: auth.organization.id
      }).route;
    }

    return undefined;
  }, [assignable, auth.organization, canViewAssignable]);

  const numbersParams = useMemo(() => {
    if (assignable) {
      return {
        assignable_id: assignable.id,
        type: "for_assignable_numbers",
        assignable_type: getModel(assignableType)
      };
    }
    return undefined;
  }, [assignable, assignableType]);

  const { data, onAdd, onDelete, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    resource: "number",
    fetcher: getNumbers,
    params: numbersParams
  });

  const numberIds = useMemo(() => {
    return Object.keys(data?.number || {});
  }, [data?.number]);

  const groupCounts = useMemo(() => {
    return numberIds.length ? [numberIds.length] : [];
  }, [numberIds.length]);

  const renderSkeleton = useCallback((rows = 5) => {
    return <RegularTableSkeleton rows={rows} columns={5} />;
  }, []);

  const renderEmptyPage = useCallback(() => {
    return <EmptyState type="number" />;
  }, []);

  const removeNumber = useCallback(
    (id) => {
      if (!online) return;

      const params = {
        ids: [id],
        assignable_id: null,
        assignable_type: null,
        resource: "assignable",
        type: "for_change_assignable"
      };

      dispatchOtherReplay(removeNumber, id);

      updateNumbers(params, false).then(() => {
        updatePrompt({ open: false });
        onDelete(id);
      });
    },
    [onDelete, online, updateNumbers, updatePrompt]
  );

  const openRemoveNumberPrompt = useCallback(
    (id) => {
      const number = data.number[id];
      const message = `Un-assign <b>${
        number.attributes.friendly_name || number.attributes.source
      }</b> from ${assignableType}? </br></br>This action will assign <b>${
        number.attributes.friendly_name || number.attributes.source
      }</b>, sms and calls of <b>${
        number.attributes.friendly_name || number.attributes.source
      }</b> to the General team.`;

      updatePrompt({
        message,
        open: true,
        headerText: "Un-assign number",
        callback: () => removeNumber(id),
        disableWith: online ? undefined : "Yes"
      });
    },
    [assignableType, data.number, online, removeNumber, updatePrompt]
  );

  const renderNumberRow = useCallback(
    (index) => {
      const number = data.number[numberIds[index]];

      return (
        <div className="table-row" key={number.id}>
          <div className="table-cell">{index + 1}</div>
          <div className="table-cell">{number.attributes.friendly_name || number.attributes.source}</div>
          <div className="table-cell">--</div>
          <div className="table-cell">{formatTableDate(number.attributes.created_at)}</div>
          <div className="table-cell has-options">
            <div className="table-cell-item-flex">
              <div className="table-cell-item">
                {!isDefault && canAssign && (
                  <div aria-haspopup="true" className="table-button" onClick={() => openRemoveNumberPrompt(number.id)}>
                    <Image alt="delete" src={deleteCommentRedImage} />
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      );
    },
    [canAssign, data.number, isDefault, numberIds, openRemoveNumberPrompt]
  );

  const renderNumbersHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">#</div>
          <div className="table-cell">Number</div>
          <div className="table-cell">Messages</div>
          <div className="table-cell">Date Created</div>
          <div className="table-cell">Action</div>
        </div>
      </div>
    );
  }, []);

  const onAddNumbers = useCallback(
    (response) => {
      onAdd(response);
      toggleIsAddModalOpen();
    },
    [onAdd, toggleIsAddModalOpen]
  );

  const renderAddNumbersModal = useCallback(() => {
    return (
      <DistroModal
        open={isAddModalOpen}
        closeModal={toggleIsAddModalOpen}
        modalClassNaclassName="assign-number-modal relay-modal"
      >
        <AssignNumbersModal
          auth={auth}
          online={online}
          assignable={assignable}
          updateState={onAddNumbers}
          assignableType={assignableType}
          onCloseModal={toggleIsAddModalOpen}
        />
      </DistroModal>
    );
  }, [assignable, assignableType, auth, isAddModalOpen, onAddNumbers, online, toggleIsAddModalOpen]);

  return (
    <>
      {renderAddNumbersModal()}
      <Portal id={headerActionsNodeId}>
        <SuspenseComponent
          hasData
          auth={auth}
          data={assignable}
          component={() =>
            canAssign ? (
              <button
                type="button"
                onClick={toggleIsAddModalOpen}
                className={`button is-rounded${assignableType === "member" ? " is-dark" : ""}`}
              >
                Add phone numbers
              </button>
            ) : null
          }
          skeleton={() => <LineSkeleton height={42} width={200} />}
        />
      </Portal>
      <div className="profile-settings-wrapper no-top">
        <div className="settings-tab-container">
          <div className="settings-tab-inner">
            <div className="table-wrapper">
              <div className="table-inner-wrapper">
                <div className="table is-fullwidth is-hoverable" style={{ height: `calc(100vh - ${filterHeight}px)` }}>
                  <div className="table-body">
                    <GroupedTable
                      loadMore={loadMore}
                      contentIds={numberIds}
                      loading={isLoadingMore}
                      groupCounts={groupCounts}
                      skeleton={renderSkeleton}
                      isReachingEnd={isReachingEnd}
                      fixedItemHeight={tableRowHeight}
                      groupContent={renderNumbersHeader}
                      renderContentRow={renderNumberRow}
                      noContentRenderer={renderEmptyPage}
                      loaderRef={infiniteLoaderRef.current}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

AssignableIndex.defaultProps = {
  isDefault: false,
  assignable: undefined
};

AssignableIndex.propTypes = {
  isDefault: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  getNumbers: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  assignable: PropTypes.instanceOf(Object),
  updateNumbers: PropTypes.func.isRequired,
  assignableType: PropTypes.string.isRequired,
  canViewAssignable: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  headerActionsNodeId: PropTypes.string.isRequired
};

export default connect(null, { updatePrompt, getNumbers, updateNumbers })(withRouter(AssignableIndex));
