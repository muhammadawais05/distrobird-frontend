import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useCallback } from "react";

import Header from "./header";
import TableRow from "./tableRow";
import getPath from "../../config/url";
import EmptyState from "../../components/empty";
import MergeVariableEditModal from "./editModal";
import DistroModal from "../../components/modal";
import { tableRowHeight } from "../../lib/object";
import { getMergeVariables } from "../../actions/mergeVariables";
import useWithSwrPages from "../../components/swr/withSwrPages";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";

const MergeVariableIndex = ({ auth, online, getMergeVariables }) => {
  const infiniteLoaderRef = useRef();

  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedMergeVariableId, setSelectedMergeVariableId] = useState(null);

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id) return undefined;

    return getPath("mergeVariablesPath", {
      organization_id: auth.organization.id
    }).route;
  }, [auth.organization?.id]);

  const onCloseModal = useCallback(() => {
    setShowEditModal(false);
  }, []);

  const { data, onAdd, onDelete, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    resource: "merge_variable",
    fetcher: getMergeVariables
  });

  const mergeVariableIds = useMemo(() => {
    return Object.keys(data?.merge_variable || {}).reverse();
  }, [data?.merge_variable]);

  const groupCounts = useMemo(() => {
    return mergeVariableIds.length ? [mergeVariableIds.length] : [];
  }, [mergeVariableIds.length]);

  const afterCreate = useCallback(
    (response) => {
      onAdd(response);
      infiniteLoaderRef.current?.scrollToIndex(0);
    },
    [onAdd]
  );

  const renderMergeVariableRow = useCallback(
    (index) => {
      const mergeVariable = data.merge_variable[mergeVariableIds[index]];
      return (
        <TableRow
          online={online}
          onDelete={onDelete}
          mergeVariable={mergeVariable}
          showEditModal={showEditModal}
          setShowEditModal={setShowEditModal}
          setSelectedMergeVariableId={setSelectedMergeVariableId}
        />
      );
    },
    [data.merge_variable, mergeVariableIds, onDelete, online, showEditModal]
  );

  const renderEmptyState = useCallback(() => <EmptyState type="merge-variable" />, []);

  const renderMergeVariableHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">Variable/Attribute name</div>
          <div className="table-cell">Type</div>
          <div className="table-cell">Value (Fall-Back)</div>
          <div className="table-cell">Data type</div>
          <div className="table-cell">Actions</div>
        </div>
      </div>
    );
  }, []);

  const renderSkeleton = useCallback((rows = 5) => {
    return <RegularTableSkeleton rows={rows} columns={5} />;
  }, []);

  const renderMergeVariableEditModal = () => {
    return (
      <DistroModal open={showEditModal} closeModal={onCloseModal} modalClass="create-attribute-modal relay-modal">
        <MergeVariableEditModal
          auth={auth}
          online={online}
          onCloseModal={onCloseModal}
          addToMergeVariables={onAdd}
          mergeVariable={data?.merge_variable?.[selectedMergeVariableId]}
        />
      </DistroModal>
    );
  };

  return (
    <>
      {renderMergeVariableEditModal()}
      <section className="dashboard-wrapper">
        <Header auth={auth} online={online} afterCreate={afterCreate} />

        <section className="dashboard-body">
          <section className="tab-content-wrapper is-opened">
            <section className="table-options-wrapper">
              <div className="table-options-group level">
                <div className="level-left filters-section has-text people">
                  <div className="level-item">
                    <p className="filter-text">Create &amp; manage merge variables for members of your organization.</p>
                  </div>
                </div>
              </div>
            </section>

            <div className="table-wrapper">
              <div className="no-checkboxes fixed-width table is-fullwidth is-hoverable">
                <div className="table-body">
                  <GroupedTable
                    loadMore={loadMore}
                    loading={isLoadingMore}
                    skeleton={renderSkeleton}
                    groupCounts={groupCounts}
                    isReachingEnd={isReachingEnd}
                    contentIds={mergeVariableIds}
                    fixedItemHeight={tableRowHeight}
                    noContentRenderer={renderEmptyState}
                    loaderRef={infiniteLoaderRef.current}
                    groupContent={renderMergeVariableHeader}
                    renderContentRow={renderMergeVariableRow}
                  />
                </div>
              </div>
            </div>
          </section>
        </section>
      </section>
    </>
  );
};

MergeVariableIndex.propTypes = {
  online: PropTypes.bool.isRequired,
  getMergeVariables: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  getMergeVariables
})(MergeVariableIndex);
