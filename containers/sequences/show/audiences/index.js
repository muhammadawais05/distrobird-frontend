import PropTypes from "prop-types";
import { useMemo, useEffect, useCallback } from "react";

import TableRow from "./tableRow";
import TableHeader from "./tableHeader";
import Portal from "../../../../components/portal";
import EmptyState from "../../../../components/empty";
import { tableRowHeight } from "../../../../lib/object";
import withCheckboxes from "../../../hocs/withCheckboxes";
import LocalSlideOut from "../../../../components/slideOut/localSlideOut";
import QueryBuilder from "../../../../components/queryBuilder/queryBuilder";
import GroupedTable from "../../../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../../../components/skeletons/table/regularTable";
import usePeopleList from "../../../../components/hooks/sequenceAudiences/usePeopleList";
import useActionsBar from "../../../../components/hooks/sequenceAudiences/useActionsBar";

const EXTRA_CLASSES = ["profile-details"];

const Audiences = ({
  id,
  auth,
  online,
  sequence,
  selectAll,
  checkedItems,
  getCheckedIds,
  resetCheckboxes,
  handleSelectAll,
  selectAllDbItems,
  attrSelectorNodeId,
  handleCheckBoxChange
}) => {
  const {
    data,
    onAdd,
    filters,
    loadMore,
    onDelete,
    canAddPeople,
    filterHeight,
    filterBoxRef,
    isReachingEnd,
    isLoadingMore,
    updateFilters,
    onPersonSelect,
    attrsToDisplay,
    resourceFilters,
    infiniteLoaderRef,
    openPersonSlideout,
    personSlideoutData,
    renderAttrSelector,
    generateCustomAttrsData
  } = usePeopleList({ id, auth, online, sequence });

  const { renderActionsBar } = useActionsBar({
    id,
    auth,
    data,
    onAdd,
    online,
    filters,
    sequence,
    onDelete,
    checkedItems,
    canAddPeople,
    getCheckedIds,
    resetCheckboxes,
    selectAllDbItems
  });

  const sequenceAudienceIds = useMemo(() => {
    return Object.keys(data?.sequence_audience || {}).reverse();
  }, [data?.sequence_audience]);

  const groupCounts = useMemo(() => {
    return sequenceAudienceIds.length ? [sequenceAudienceIds.length] : [];
  }, [sequenceAudienceIds.length]);
  const renderEmptyState = useCallback(() => <EmptyState type="people" />, []);
  const renderSkeleton = useCallback((rows = 4) => <RegularTableSkeleton rows={rows} columns={5} />, []);
  const onCheckSelectAll = useCallback(
    (e) => handleSelectAll(e, sequenceAudienceIds),
    [sequenceAudienceIds, handleSelectAll]
  );
  const renderTableHeader = useCallback(
    () => <TableHeader selectAll={selectAll} attrsToDisplay={attrsToDisplay} onSelectAll={onCheckSelectAll} />,
    [selectAll, attrsToDisplay, onCheckSelectAll]
  );
  const onCheckBoxChange = useCallback(
    (e) => handleCheckBoxChange(e, sequenceAudienceIds),
    [sequenceAudienceIds, handleCheckBoxChange]
  );

  useEffect(() => {
    if (selectAll) onCheckSelectAll({ target: { checked: true } });
  }, [data, selectAll, onCheckSelectAll]);

  const renderTableRow = useCallback(
    (index) => {
      const sequenceAudience = data.sequence_audience[sequenceAudienceIds[index]];
      const person = data.person[sequenceAudience.attributes.person_id];
      const clearbitData = data.clearbit_data?.[person.attributes.clearbit_data_id];
      const defaultChannels = person.attributes.default_channel_ids.map((channelId) => data.channel[channelId]);
      const campaignAudience = data.campaign_audience?.[sequenceAudience.attributes.campaign_audience_id];
      const campaignInteraction = data.campaign_interaction?.[campaignAudience?.attributes?.campaign_interaction_id];
      return (
        <TableRow
          index={index}
          person={person}
          selectAll={selectAll}
          clearbitData={clearbitData}
          checkedItems={checkedItems}
          onPersonSelect={onPersonSelect}
          defaultChannels={defaultChannels}
          campaignAudience={campaignAudience}
          onCheckBoxChange={onCheckBoxChange}
          sequenceAudience={sequenceAudience}
          campaignInteraction={campaignInteraction}
          generateCustomAttrsData={generateCustomAttrsData}
        />
      );
    },
    [
      selectAll,
      checkedItems,
      data?.person,
      data?.channel,
      onPersonSelect,
      onCheckBoxChange,
      data?.clearbit_data,
      sequenceAudienceIds,
      generateCustomAttrsData,
      data?.sequence_audience,
      data?.campaign_audience,
      data?.campaign_interaction
    ]
  );

  return (
    <>
      <Portal id={attrSelectorNodeId} childClass="custom-dropdown-el">
        {renderAttrSelector?.()}
      </Portal>
      <LocalSlideOut open={openPersonSlideout} extraClasses={EXTRA_CLASSES}>
        {personSlideoutData}
      </LocalSlideOut>
      {renderActionsBar()}
      <section className="tab-content-wrapper is-opened">
        <section className="table-options-wrapper" ref={filterBoxRef}>
          <div className="table-options-group level">
            <div className="level-left filters-section transactions">
              <div className="level-item">
                <QueryBuilder
                  auth={auth}
                  onChange={updateFilters}
                  attributes={resourceFilters}
                  loadingData={resourceFilters.length === 0}
                />
              </div>
            </div>
            <div className="level-right">
              <div className="level-item" />
            </div>
          </div>
        </section>
        <div className="table-wrapper">
          <div
            style={{ height: `calc(100vh - ${filterHeight}px)` }}
            className="table campaign-dashboard-audience fixed-width is-fullwidth is-hoverable"
          >
            <div className="table-body">
              <GroupedTable
                loadMore={loadMore}
                loading={isLoadingMore}
                skeleton={renderSkeleton}
                groupCounts={groupCounts}
                isReachingEnd={isReachingEnd}
                loaderRef={infiniteLoaderRef}
                contentIds={sequenceAudienceIds}
                fixedItemHeight={tableRowHeight}
                groupContent={renderTableHeader}
                renderContentRow={renderTableRow}
                noContentRenderer={renderEmptyState}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

Audiences.defaultProps = {
  id: undefined,
  sequence: undefined
};

Audiences.propTypes = {
  id: PropTypes.string,
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  sequence: PropTypes.instanceOf(Object),
  getCheckedIds: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  selectAllDbItems: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  attrSelectorNodeId: PropTypes.string.isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired
};

export default withCheckboxes(Audiences);
