import pluralize from "pluralize";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useMemo, useRef, useCallback } from "react";

import Footer from "./footer";
import AddDncModal from "./addModal";
import getPath from "../../config/url";
import Image from "../../components/image";
import Portal from "../../components/portal";
import EmptyState from "../../components/empty";
import getDncs from "../../actions/dncs/getDncs";
import DistroModal from "../../components/modal";
import withCheckboxes from "../hocs/withCheckboxes";
import { formatTableDate } from "../../lib/dateUtil";
import { checkMemberCan } from "../common/can/member";
import Checkbox from "../../components/inputs/checkbox";
import destroyDncs from "../../actions/dncs/destroyDncs";
import SuspenseComponent from "../../components/suspense";
import avatar1Image from "../../public/images/avatar1.jpg";
import updatePrompt from "../../actions/prompt/updatePrompt";
import { USE_BLOCKLIST } from "../../config/ability/constants";
import useWithSwrPages from "../../components/swr/withSwrPages";
import LineSkeleton from "../../components/skeletons/common/line";
import generalNotification from "../../lib/notifications/general";
import QueryFilter from "../../components/queryBuilder/queryFilter";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import icons8BuyUpgradeImage from "../../public/images/icons8-buy-upgrade.svg";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";
import FeatureUpgradeTrigger1 from "../../components/payment/featureUpgradeTrigger1";
import updateOrganizationStat from "../../actions/reports/organizationStats/updateOrganizationStat";
import { doNothing, filterBaseHeight, headerHeight, tableRowHeight, tabsHeight } from "../../lib/object";

const dncType = {
  header: "block list",
  type: "for_blocklist"
};

const BlocksList = ({
  auth,
  online,
  getDncs,
  selectAll,
  openToastr,
  canReadDncs,
  destroyDncs,
  checkedItems,
  updatePrompt,
  getCheckedIds,
  canCreateDncs,
  handleSelectAll,
  resetCheckboxes,
  organizationStat,
  canUnblockContacts,
  headerActionsNodeId,
  handleCheckBoxChange,
  updateOrganizationStat
}) => {
  const filterBoxRef = useRef();
  const infiniteLoaderRef = useRef();

  const pageKey = useRef({ page: "dncs_index" });
  const [params, setParams] = useState({ type: dncType.type });
  const [filterHeight, setFilterHeight] = useState(headerHeight + filterBaseHeight + tabsHeight);

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id || !canReadDncs) return "";

    return getPath("dncPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization?.id, canReadDncs]);

  const {
    data: indexData,
    onAdd,
    onDelete,
    clearSwrPages,
    loadMore,
    isLoadingMore,
    isReachingEnd
  } = useWithSwrPages({
    auth,
    online,
    params,
    baseUrl,
    resource: "dnc",
    fetcher: getDncs
  });

  const dncIds = useMemo(() => {
    return Object.keys(indexData?.dnc || {}).reverse();
  }, [indexData?.dnc]);

  const groupCounts = useMemo(() => {
    return dncIds.length ? [dncIds.length] : [];
  }, [dncIds.length]);

  const [showDncModal, setShowDncModal] = useState(false);

  const handleAddModal = useCallback(() => {
    setShowDncModal((state) => !state);
  }, []);

  const onCloseModal = useCallback(
    (data) => {
      if (data) {
        onAdd(data);
        infiniteLoaderRef.current.scrollToIndex(0);
      }
      handleAddModal();
    },
    [handleAddModal, onAdd]
  );

  const renderAddDncModal = useCallback(() => {
    return (
      <DistroModal open={showDncModal} closeModal={handleAddModal} modalClass="add-to-dnc-modal relay-modal">
        <AddDncModal
          auth={auth}
          online={online}
          dncType={dncType}
          onCloseModal={onCloseModal}
          organizationStat={organizationStat}
        />
      </DistroModal>
    );
  }, [auth, online, onCloseModal, showDncModal, handleAddModal, organizationStat]);

  const hasBlocklistLicense = useMemo(
    () =>
      checkMemberCan({
        auth,
        actions: [USE_BLOCKLIST]
      }),
    [auth]
  );

  const renderSkeleton = useCallback((rows = 5) => {
    return <RegularTableSkeleton rows={rows} columns={5} />;
  }, []);

  const renderEmptyState = useCallback(() => <EmptyState type="block-list" />, []);

  const onCheckSelectAll = useCallback((e) => handleSelectAll(e, dncIds), [dncIds, handleSelectAll]);
  const onCheckBoxChange = useCallback((e) => handleCheckBoxChange(e, dncIds), [dncIds, handleCheckBoxChange]);

  const renderTableHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">
            <Checkbox name="all" checked={selectAll} onChange={onCheckSelectAll} />
          </div>
          <div className="table-cell">Email/Phone</div>
          <div className="table-cell">Added by</div>
          <div className="table-cell">Date</div>
        </div>
      </div>
    );
  }, [onCheckSelectAll, selectAll]);

  const renderTableRow = useCallback(
    (index) => {
      const dnc = indexData.dnc[dncIds[index]];
      const { attributes } = dnc;
      const member = indexData.member[attributes.member_id];
      return (
        <div key={dnc.id} className={`${checkedItems.get(dnc.id) ? "selected" : ""} table-row`}>
          <div className="table-cell">
            <Checkbox
              name={dnc.id}
              _index={index}
              onChange={onCheckBoxChange}
              checked={checkedItems.get(dnc.id) || selectAll}
            />
          </div>
          <div className="table-cell">{attributes.blockable}</div>
          <div className="table-cell">
            <div className="table-contact-group">
              <Image alt="customer avatar" src={avatar1Image} className="table-contact-avatar customer" />
              <span className="table-contact-name">{member.attributes.name}</span>
            </div>
          </div>
          <div className="table-cell">{formatTableDate(attributes.created_at)}</div>
        </div>
      );
    },
    [checkedItems, dncIds, indexData, onCheckBoxChange, selectAll]
  );

  const updateFilter = useCallback(
    (data) => {
      if (data.params && data.validFilters) {
        clearSwrPages(baseUrl, data.params);
        setParams({ ...data.params, type: dncType.type });
        setFilterHeight(headerHeight + tabsHeight + filterBoxRef.current.offsetHeight);
      }
    },
    [baseUrl, clearSwrPages]
  );

  const onBulkDeleteConfirm = useCallback(() => {
    if (!online) return undefined;

    const ids = getCheckedIds();
    return destroyDncs({ ids, type: dncType.type })
      .then((response) => {
        onDelete(ids);

        updateOrganizationStat(Object.values(response.organization_stat)[0].attributes);
        updatePrompt({ open: false });
        resetCheckboxes();
        openToastr(
          generalNotification({
            resource: "dncs",
            notificationText: "Contact unblocked succesfully"
          })
        );
      })
      .catch(doNothing);
  }, [online, getCheckedIds, destroyDncs, onDelete, updateOrganizationStat, updatePrompt, resetCheckboxes, openToastr]);

  const handleDncDelete = useCallback(() => {
    const message = `Are you sure you want to delete the selected ${pluralize("record", checkedItems.size, true)}`;
    updatePrompt({
      message,
      open: true,
      callback: onBulkDeleteConfirm,
      headerText: "Delete DNC contacts",
      disableWith: online ? undefined : "Yes"
    });
  }, [checkedItems.size, onBulkDeleteConfirm, online, updatePrompt]);

  const renderAddButton = useCallback(
    () => (
      <SuspenseComponent
        auth={auth}
        skeleton={() => <LineSkeleton height={50} width={150} />}
        component={() =>
          canCreateDncs ? (
            <>
              {renderAddDncModal()}
              <button
                type="button"
                onClick={!hasBlocklistLicense ? null : handleAddModal}
                className={`button is-link ${!hasBlocklistLicense ? "upgrade-dropdown" : ""}`}
              >
                Add to Block list
                {!hasBlocklistLicense && (
                  <div className="upgrade-container">
                    <Image src={icons8BuyUpgradeImage} alt="" />
                    <FeatureUpgradeTrigger1
                      permissionValue
                      featureKey="block_list"
                      tooltipClassName="right"
                      title="Get all Block list access"
                      permissionKey="block_list_allowed"
                    />
                  </div>
                )}
              </button>
            </>
          ) : null
        }
      />
    ),
    [auth, canCreateDncs, handleAddModal, renderAddDncModal, hasBlocklistLicense]
  );

  return (
    <>
      <Portal id={headerActionsNodeId} childClass="level-item">
        {renderAddButton()}
      </Portal>
      <section className="table-options-wrapper" ref={filterBoxRef}>
        <div className="table-options-group level">
          <div className="level-left filters-section transactions">
            <div className="level-item">
              <QueryFilter auth={auth} online={online} onChange={updateFilter} params={pageKey.current} />
            </div>
          </div>
          <div className="level-right">
            <div className="level-item" />
          </div>
        </div>
      </section>
      <div className="table-wrapper">
        <div className="dnc table is-fullwidth is-hoverable" style={{ height: `calc(100vh - ${filterHeight}px)` }}>
          <div className="table-body">
            <GroupedTable
              loadMore={loadMore}
              contentIds={dncIds}
              loading={isLoadingMore}
              groupCounts={groupCounts}
              skeleton={renderSkeleton}
              loaderRef={infiniteLoaderRef}
              isReachingEnd={isReachingEnd}
              fixedItemHeight={tableRowHeight}
              groupContent={renderTableHeader}
              renderContentRow={renderTableRow}
              noContentRenderer={renderEmptyState}
            />
          </div>
        </div>

        {canUnblockContacts && checkedItems.size > 0 && (
          <Footer
            checkedItems={checkedItems}
            handleDelete={handleDncDelete}
            count={organizationStat.block_list_count}
          />
        )}
      </div>
    </>
  );
};

BlocksList.propTypes = {
  online: PropTypes.bool.isRequired,
  getDncs: PropTypes.func.isRequired,
  selectAll: PropTypes.bool.isRequired,
  canReadDncs: PropTypes.bool.isRequired,
  destroyDncs: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  canCreateDncs: PropTypes.bool.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  canUnblockContacts: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  headerActionsNodeId: PropTypes.string.isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(
  connect(null, {
    getDncs,
    openToastr,
    destroyDncs,
    updatePrompt,
    updateOrganizationStat
  })(BlocksList)
);
