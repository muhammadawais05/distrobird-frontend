import PropTypes from "prop-types";
import { useEffect, useCallback, useMemo } from "react";

import TemplateRow from "./row";
import EmptyState from "../../components/empty";
import { tableRowHeight } from "../../lib/object";
import Checkbox from "../../components/inputs/checkbox";
import useWithSwrPages from "../../components/swr/withSwrPages";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";

const TemplatesTable = ({
  auth,
  height,
  online,
  params,
  baseUrl,
  fetcher,
  selectAll,
  checkedItems,
  setIndexData,
  setCallbacks,
  triggerEditTags,
  canEditTemplate,
  canMoveTemplate,
  triggerSendTest,
  handleSelectAll,
  templateFolderid,
  canCreateTemplate,
  canDeleteTemplate,
  triggerMoveTemplate,
  triggerEditTemplate,
  handleCheckBoxChange,
  triggerCreateTemplate,
  triggerDeleteTemplate
}) => {
  const { data, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    params,
    baseUrl,
    fetcher,
    setCallbacks,
    resource: "template"
  });

  useEffect(() => {
    setIndexData(data);
  }, [data, setIndexData]);

  const templateIds = useMemo(() => {
    return Object.keys(data?.template || {});
  }, [data?.template]);

  const groupCounts = useMemo(() => {
    return templateIds.length ? [templateIds.length] : [];
  }, [templateIds.length]);

  const renderSkeleton = useCallback((rows = 4) => <RegularTableSkeleton rows={rows} columns={12} />, []);

  const renderEmptyState = useCallback(() => {
    return <EmptyState type="template" />;
  }, []);

  const onSelectAll = useCallback((e) => handleSelectAll(e, templateIds), [handleSelectAll, templateIds]);

  const onCheckBoxChange = useCallback(
    (e) => handleCheckBoxChange(e, templateIds),
    [handleCheckBoxChange, templateIds]
  );

  useEffect(() => {
    if (selectAll) onSelectAll({ target: { checked: true } });
  }, [data, selectAll, onSelectAll]);

  const renderTemplateHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">
            <Checkbox name="all" checked={selectAll} onChange={onSelectAll} />
          </div>
          <div className="table-cell">Name</div>
          <div className="table-cell">Owner</div>
          <div className="table-cell">Date created</div>
          <div className="table-cell">Type</div>
          <div className="table-cell">Tags</div>
          <div className="table-cell">Sent</div>
          <div className="table-cell">Opened</div>
          <div className="table-cell">Clicked</div>
          <div className="table-cell">Replied</div>
          <div className="table-cell">Actions</div>
        </div>
      </div>
    );
  }, [onSelectAll, selectAll]);

  const renderTemplateRow = useCallback(
    (index) => {
      const template = data.template[templateIds[index]];
      const member = data.member[template.attributes.member_id];

      return (
        <TemplateRow
          auth={auth}
          index={index}
          member={member}
          template={template}
          selectAll={selectAll}
          checkedItems={checkedItems}
          triggerEditTags={triggerEditTags}
          triggerSendTest={triggerSendTest}
          canMoveTemplate={canMoveTemplate}
          canEditTemplate={canEditTemplate}
          onCheckBoxChange={onCheckBoxChange}
          templateFolderid={templateFolderid}
          canCreateTemplate={canCreateTemplate}
          canDeleteTemplate={canDeleteTemplate}
          triggerEditTemplate={triggerEditTemplate}
          triggerMoveTemplate={triggerMoveTemplate}
          triggerCreateTemplate={triggerCreateTemplate}
          triggerDeleteTemplate={triggerDeleteTemplate}
        />
      );
    },
    [
      auth,
      selectAll,
      templateIds,
      data?.member,
      checkedItems,
      data?.template,
      triggerEditTags,
      triggerSendTest,
      canMoveTemplate,
      canEditTemplate,
      onCheckBoxChange,
      templateFolderid,
      canCreateTemplate,
      canDeleteTemplate,
      triggerEditTemplate,
      triggerMoveTemplate,
      triggerCreateTemplate,
      triggerDeleteTemplate
    ]
  );

  return (
    <div className="table-wrapper">
      <div className="table is-fullwidth fixed-width" style={{ height: `calc(100vh - ${height}px)` }}>
        <div className="table-body">
          <GroupedTable
            loadMore={loadMore}
            loading={isLoadingMore}
            contentIds={templateIds}
            groupCounts={groupCounts}
            skeleton={renderSkeleton}
            isReachingEnd={isReachingEnd}
            fixedItemHeight={tableRowHeight}
            groupContent={renderTemplateHeader}
            renderContentRow={renderTemplateRow}
            noContentRenderer={renderEmptyState}
          />
        </div>
      </div>
    </div>
  );
};

TemplatesTable.defaultProps = {
  templateFolderid: undefined
};

TemplatesTable.propTypes = {
  online: PropTypes.bool.isRequired,
  fetcher: PropTypes.func.isRequired,
  templateFolderid: PropTypes.string,
  height: PropTypes.number.isRequired,
  selectAll: PropTypes.bool.isRequired,
  baseUrl: PropTypes.string.isRequired,
  setCallbacks: PropTypes.func.isRequired,
  setIndexData: PropTypes.func.isRequired,
  triggerEditTags: PropTypes.func.isRequired,
  canEditTemplate: PropTypes.bool.isRequired,
  canMoveTemplate: PropTypes.bool.isRequired,
  triggerSendTest: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  canCreateTemplate: PropTypes.bool.isRequired,
  canDeleteTemplate: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  triggerMoveTemplate: PropTypes.func.isRequired,
  triggerEditTemplate: PropTypes.func.isRequired,
  params: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  triggerCreateTemplate: PropTypes.func.isRequired,
  triggerDeleteTemplate: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired
};

export default TemplatesTable;
