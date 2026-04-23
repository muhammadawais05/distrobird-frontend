import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import Table from "./table";
import Actions from "./actions";
import ActionsBar from "./actionsBar";
import getPath from "../../../config/url";
import withCheckboxes from "../../hocs/withCheckboxes";
import { checkMemberCan } from "../../common/can/member";
import useWithSwrPages from "../../../components/swr/withSwrPages";
import QueryFilter from "../../../components/queryBuilder/queryFilter";
import getNumberGroups from "../../../actions/numberGroups/getNumberGroups";
import { headerHeight, filterBaseHeight, tabsHeight } from "../../../lib/object";
import { EDIT_NUMBER_GROUPS, READ_NUMBER_GROUPS } from "../../../config/ability/constants";

const EDIT_ACTIONS = [EDIT_NUMBER_GROUPS];
const VIEW_ACTIONS = [READ_NUMBER_GROUPS];

const PATHNAME = "numberGroupsPath";
const FILTER_PAGE = { page: "number_groups_index" };

const GroupsList = ({
  auth,
  type,
  online,
  selectAll,
  checkedItems,
  getCheckedIds,
  getNumberGroups,
  handleSelectAll,
  openCreateModal,
  resetCheckboxes,
  organizationStat,
  toggleCreateModal,
  handleCheckBoxChange
}) => {
  const filterBoxRef = useRef();
  const infiniteLoaderRef = useRef();

  const [filters, setFilters] = useState({ type });

  const [openEditModal, setOpenEditModal] = useState(false);
  const [selectedNumberGroupId, setSelectedNumberGroupId] = useState(null);

  const [filterHeight, setFilterHeight] = useState(headerHeight + filterBaseHeight + tabsHeight);
  const canViewNumberGroups = useMemo(() => checkMemberCan({ auth, actions: VIEW_ACTIONS }), [auth]);

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id || !canViewNumberGroups) return "";

    return getPath(PATHNAME, {
      organization_id: auth.organization.id
    }).route;
  }, [auth.organization?.id, canViewNumberGroups]);

  const fetchOn = useCallback(() => {
    if (canViewNumberGroups) return true;

    throw new Error("cannot view numbers");
  }, [canViewNumberGroups]);

  const { data, onAdd, onDelete, onClearSwrPages, loadMore, isReachingEnd, isLoadingMore } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    fetchOn,
    params: filters,
    resource: "number_group",
    fetcher: getNumberGroups
  });

  const updateFilters = useCallback(
    ({ filterParams, validFilters }) => {
      setFilterHeight(headerHeight + filterBoxRef.current.offsetHeight);
      if (validFilters) {
        onClearSwrPages(baseUrl, filterParams);
        setFilters(filterParams);
      }
    },
    [baseUrl, onClearSwrPages]
  );

  const toggleEditModal = useCallback(() => setOpenEditModal(!openEditModal), [openEditModal]);

  const canEditNumberGroups = useMemo(() => checkMemberCan({ auth, actions: EDIT_ACTIONS }), [auth]);

  useEffect(() => {
    if (openEditModal) setOpenEditModal(canEditNumberGroups);
  }, [canEditNumberGroups, openEditModal]);

  useEffect(() => {
    if (selectAll && Object.keys(data?.number_group || {}).length === 0) resetCheckboxes();
  }, [data?.number_group, selectAll, resetCheckboxes]);

  return (
    <>
      <Actions
        auth={auth}
        online={online}
        indexData={data}
        openEditModal={openEditModal}
        updateNumberGroupsState={onAdd}
        openCreateModal={openCreateModal}
        toggleEditModal={toggleEditModal}
        toggleCreateModal={toggleCreateModal}
        selectedNumberGroupId={selectedNumberGroupId}
        infiniteLoaderRef={infiniteLoaderRef.current}
      />
      <section className="table-options-wrapper" ref={filterBoxRef}>
        <div className="table-options-group level">
          <div className="level-left filters-section transactions">
            <div className="level-item">
              <QueryFilter auth={auth} online={online} params={FILTER_PAGE} onChange={updateFilters} />
            </div>
          </div>
          <div className="level-right">
            <div className="level-item" />
          </div>
        </div>
      </section>
      <Table
        auth={auth}
        data={data}
        online={online}
        loadMore={loadMore}
        selectAll={selectAll}
        height={filterHeight}
        checkedItems={checkedItems}
        removeNumberGroups={onDelete}
        isLoadingMore={isLoadingMore}
        isReachingEnd={isReachingEnd}
        handleSelectAll={handleSelectAll}
        toggleEditModal={toggleEditModal}
        infiniteLoaderRef={infiniteLoaderRef}
        canEditNumberGroups={canEditNumberGroups}
        handleCheckBoxChange={handleCheckBoxChange}
        setSelectedNumberGroupId={setSelectedNumberGroupId}
      />
      <ActionsBar
        auth={auth}
        online={online}
        indexData={data}
        checkedItems={checkedItems}
        getCheckedIds={getCheckedIds}
        removeNumberGroups={onDelete}
        updateNumberGroupsState={onAdd}
        resetCheckboxes={resetCheckboxes}
        organizationStat={organizationStat}
      />
    </>
  );
};

GroupsList.defaultProps = { type: "" };

GroupsList.propTypes = {
  type: PropTypes.string,
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  getNumberGroups: PropTypes.func.isRequired,
  openCreateModal: PropTypes.bool.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  toggleCreateModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(connect(null, { getNumberGroups })(GroupsList));
