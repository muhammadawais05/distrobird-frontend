import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import Actions from "./actions";
import TableRow from "./tableRow";
import ActionsBar from "./actionsBar";
import getPath from "../../../config/url";
import { getTags } from "../../../actions/tags";
import EmptyState from "../../../components/empty";
import withCheckboxes from "../../hocs/withCheckboxes";
import { checkMemberCan } from "../../common/can/member";
import Checkbox from "../../../components/inputs/checkbox";
import useWithSwrPages from "../../../components/swr/withSwrPages";
import GroupedTable from "../../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../../components/skeletons/table/regularTable";
import { EDIT_TAGS, READ_TAGS, DELETE_TAGS } from "../../../config/ability/constants";
import { filterBaseHeight, headerHeight, tableRowHeight, tabsHeight } from "../../../lib/object";

const EDIT_ACTIONS = [EDIT_TAGS];
const READ_ACTIONS = [READ_TAGS];
const DELETE_ACTIONS = [DELETE_TAGS];

const List = ({
  auth,
  online,
  params,
  getTags,
  selectAll,
  checkedItems,
  getCheckedIds,
  openCreateModal,
  resetCheckboxes,
  handleSelectAll,
  organizationStat,
  toggleCreateModal,
  handleCheckBoxChange
}) => {
  const infiniteLoaderRef = useRef();

  const [selectedTagId, setSelectedTagId] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [filterHeight, setFilterHeight] = useState(headerHeight + filterBaseHeight + tabsHeight);

  const canView = useMemo(() => checkMemberCan({ auth, actions: READ_ACTIONS }), [auth]);

  const canEdit = useMemo(() => checkMemberCan({ auth, actions: EDIT_ACTIONS }), [auth]);

  const canDelete = useMemo(() => checkMemberCan({ auth, actions: DELETE_ACTIONS }), [auth]);

  useEffect(() => {
    if (showEditModal && !canEdit) {
      setSelectedTagId(null);
      setShowEditModal(false);
    }
  }, [showEditModal, canEdit]);

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id || !canView) return undefined;

    return getPath("tagsPath", {
      organization_id: auth.organization.id
    }).route;
  }, [auth.organization?.id, canView]);

  const toggleEditModal = useCallback(() => setShowEditModal((state) => !state), []);

  const fetchOn = useCallback(() => {
    if (canView) return true;

    throw new Error("cannot view tags");
  }, [canView]);

  const { data, onAdd, onDelete, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    params,
    baseUrl,
    fetchOn,
    resource: "tag",
    fetcher: getTags
  });

  const tagIds = useMemo(() => {
    return Object.keys(data?.tag || {}).reverse();
  }, [data?.tag]);

  const groupCounts = useMemo(() => {
    return tagIds.length ? [tagIds.length] : [];
  }, [tagIds.length]);

  const removeTags = useCallback(
    (ids) => {
      onDelete(ids);
      resetCheckboxes();
    },
    [onDelete, resetCheckboxes]
  );

  const afterCreateTag = useCallback(
    (response) => {
      if (Object.values(response.tag)[0].attributes.tag_type === params.tag_type) onAdd(response);
      infiniteLoaderRef.current?.scrollToIndex(0);
    },
    [onAdd, params]
  );

  const onCheckBoxChange = useCallback(
    (e) => {
      handleCheckBoxChange(e, tagIds);
    },
    [handleCheckBoxChange, tagIds]
  );

  const onCheckSelectAll = useCallback(
    (e) => {
      handleSelectAll(e, tagIds);
    },
    [handleSelectAll, tagIds]
  );

  const renderTagsRow = useCallback(
    (index) => {
      const tag = data.tag[tagIds[index]];
      const member = data.member?.[tag.attributes.member_id];

      return (
        <TableRow
          tag={tag}
          index={index}
          member={member}
          online={online}
          canEdit={canEdit}
          onDelete={onDelete}
          canDelete={canDelete}
          toggleEditModal={toggleEditModal}
          onCheckBoxChange={onCheckBoxChange}
          setSelectedTagId={setSelectedTagId}
          checked={checkedItems.get(tag.id) || selectAll}
        />
      );
    },
    [
      tagIds,
      online,
      canEdit,
      onDelete,
      canDelete,
      selectAll,
      data?.tag,
      checkedItems,
      data?.member,
      toggleEditModal,
      onCheckBoxChange
    ]
  );

  const renderEmptyState = useCallback(() => <EmptyState type="tag" />, []);

  const renderTagHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">
            <Checkbox name="all" checked={selectAll} onChange={onCheckSelectAll} />
          </div>
          <div className="table-cell">Tag Name</div>
          <div className="table-cell">Usage</div>
          <div className="table-cell">Date</div>
          <div className="table-cell">Created by</div>
          <div className="table-cell">Actions</div>
        </div>
      </div>
    );
  }, [onCheckSelectAll, selectAll]);

  const renderSkeleton = useCallback((rows = 5) => {
    return <RegularTableSkeleton rows={rows} columns={4} />;
  }, []);

  return (
    <div className="table-wrapper">
      <Actions
        auth={auth}
        data={data}
        online={online}
        openEditModal={showEditModal}
        selectedTagId={selectedTagId}
        afterCreateTag={afterCreateTag}
        currentTagType={params.tag_type}
        openCreateModal={openCreateModal}
        toggleEditModal={toggleEditModal}
        toggleCreateModal={toggleCreateModal}
      />

      <div
        style={{ height: `calc(100vh - ${filterHeight}px)` }}
        className="fixed-width table is-fullwidth is-hoverable table-wrapper rm-gutter"
      >
        <div className="table-body">
          <GroupedTable
            loadMore={loadMore}
            contentIds={tagIds}
            loading={isLoadingMore}
            groupCounts={groupCounts}
            skeleton={renderSkeleton}
            isReachingEnd={isReachingEnd}
            groupContent={renderTagHeader}
            renderContentRow={renderTagsRow}
            fixedItemHeight={tableRowHeight}
            noContentRenderer={renderEmptyState}
            loaderRef={infiniteLoaderRef.current}
          />
        </div>
      </div>

      <ActionsBar
        auth={auth}
        online={online}
        removeTags={removeTags}
        checkedItems={checkedItems}
        getCheckedIds={getCheckedIds}
        organizationStat={organizationStat}
      />
    </div>
  );
};

List.defaultProps = { params: {} };

List.propTypes = {
  online: PropTypes.bool.isRequired,
  getTags: PropTypes.func.isRequired,
  selectAll: PropTypes.bool.isRequired,
  params: PropTypes.instanceOf(Object),
  getCheckedIds: PropTypes.func.isRequired,
  openCreateModal: PropTypes.bool.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  toggleCreateModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(connect(null, { getTags })(List));
