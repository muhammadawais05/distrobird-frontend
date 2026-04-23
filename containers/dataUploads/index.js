import dayjs from "dayjs";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useState, useCallback } from "react";

import Header from "./header";
import TableRow from "./tableRow";
import getPath from "../../config/url";
import ErrorSlideOut from "./errorsSlideOut";
import EmptyState from "../../components/empty";
import { tableRowHeight } from "../../lib/object";
import { getDataUploads } from "../../actions/dataUploads";
import useWithSwrPages from "../../components/swr/withSwrPages";
import LocalSlideOut from "../../components/slideOut/localSlideOut";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";

const extraClasses = ["import-errors"];

const ImportHistoryIndex = ({ auth, online, getDataUploads }) => {
  const [showSlideOut, setShowSlideOut] = useState(false);
  const [selectedDataUploadId, setSelectedDataUploadId] = useState(null);

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id) return undefined;

    return getPath("dataUploadsPath", {
      organization_id: auth.organization.id
    }).route;
  }, [auth.organization?.id]);

  const { data, onDelete, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    resource: "data_upload",
    fetcher: getDataUploads
  });

  const dataUploadIds = useMemo(() => {
    return Object.keys(data?.data_upload || {}).reverse();
  }, [data?.data_upload]);

  const groupCounts = useMemo(() => {
    return dataUploadIds.length ? [dataUploadIds.length] : [];
  }, [dataUploadIds.length]);

  const setDataUploadId = useCallback((dataUploadId) => setSelectedDataUploadId(dataUploadId), []);

  const openErrorSlide = useCallback(
    (id) => {
      setDataUploadId(id);
      setShowSlideOut(true);
    },
    [setDataUploadId]
  );

  const closeErrorSlideOut = useCallback(() => {
    setDataUploadId(null);
    setShowSlideOut(false);
  }, [setDataUploadId]);

  const renderSkeleton = useCallback((rows = 5) => <RegularTableSkeleton rows={rows} columns={7} />, []);

  const slideOutComponent = () => {
    return (
      <LocalSlideOut open={showSlideOut} extraClasses={extraClasses}>
        <ErrorSlideOut
          online={online}
          onClose={closeErrorSlideOut}
          dataUpload={data?.data_upload?.[selectedDataUploadId]}
        />
      </LocalSlideOut>
    );
  };

  const renderTableRow = useCallback(
    (index) => {
      const dataUpload = data.data_upload[dataUploadIds[index]];
      return <TableRow online={online} onDelete={onDelete} dataUpload={dataUpload} openErrorSlide={openErrorSlide} />;
    },
    [data.data_upload, dataUploadIds, onDelete, online, openErrorSlide]
  );

  const renderEmptyState = useCallback(() => <EmptyState type="import-history" />, []);

  const renderTableHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">Date</div>
          <div className="table-cell">Filename</div>
          <div className="table-cell">Imported</div>
          <div className="table-cell">Processing</div>
          <div className="table-cell">Status</div>
          <div className="table-cell">Errors</div>
          <div className="table-cell">Actions</div>
        </div>
      </div>
    );
  }, []);

  return (
    <>
      {slideOutComponent()}
      <section className="dashboard-wrapper">
        <Header auth={auth} online={online} />
        <section className="dashboard-body">
          <section className="tab-content-wrapper is-opened">
            <section className="table-options-wrapper">
              <div className="table-options-group level">
                <div className="level-left filters-section has-text people">
                  <div className="level-item">
                    <p className="filter-text">
                      View all the files you&apos;ve imported — Last import:
                      {dataUploadIds[0]
                        ? ` ${dayjs(data.data_upload[dataUploadIds[0]].attributes.created_at).format("DD/MM/YYYY")}`
                        : " nil"}
                    </p>
                  </div>
                </div>
              </div>
            </section>
            <div className="table-wrapper">
              <div className="table is-fullwidth no-checkboxes is-hoverable">
                <div className="table-body">
                  <GroupedTable
                    loadMore={loadMore}
                    loading={isLoadingMore}
                    skeleton={renderSkeleton}
                    groupCounts={groupCounts}
                    contentIds={dataUploadIds}
                    isReachingEnd={isReachingEnd}
                    groupContent={renderTableHeader}
                    fixedItemHeight={tableRowHeight}
                    renderContentRow={renderTableRow}
                    noContentRenderer={renderEmptyState}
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

ImportHistoryIndex.propTypes = {
  online: PropTypes.bool.isRequired,
  getDataUploads: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getDataUploads })(ImportHistoryIndex);
