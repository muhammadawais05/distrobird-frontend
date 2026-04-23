import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useCallback, useMemo } from "react";

import Header from "./header";
import getPath from "../../config/url";
import Description from "./description";
import Image from "../../components/image";
import TableDropdown from "./tableDropdown";
import { formatTableDate } from "../../lib/dateUtil";
import avatar1Image from "../../public/images/avatar1.jpg";
import updatePrompt from "../../actions/prompt/updatePrompt";
import useWithSwrPages from "../../components/swr/withSwrPages";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";
import getVerifiedNumbers from "../../actions/verifiedNumbers/getVerifiedNumbers";
import destroyVerifiedNumber from "../../actions/verifiedNumbers/destroyVerifiedNumber";
import { alertHeight, headerHeight, tableRowHeight, dispatchOtherReplay } from "../../lib/object";

const Index = ({ auth, online, updatePrompt, getVerifiedNumbers, destroyVerifiedNumber }) => {
  const infiniteLoaderRef = useRef();
  const selectedVerifiedNumberId = useRef(null);

  const baseUrl = useMemo(() => {
    if (auth.organization?.id) {
      return getPath("verifiedNumbersPath", {
        organization_id: auth.organization.id
      }).route;
    }
    return "";
  }, [auth]);

  const { data, onAdd, onDelete, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    baseUrl,
    resource: "verified_number",
    fetcher: getVerifiedNumbers
  });

  const verifiedNumberIds = useMemo(() => {
    return Object.keys(data?.verified_number || {}).reverse();
  }, [data?.verified_number]);

  const groupCounts = useMemo(() => {
    return verifiedNumberIds.length ? [verifiedNumberIds.length] : [];
  }, [verifiedNumberIds.length]);

  const onAddVerifiedNumber = useCallback(
    (res) => {
      onAdd(res);
      infiniteLoaderRef.current.scrollToIndex(0);
    },
    [onAdd]
  );

  const renderSkeleton = useCallback((rows = 4) => <RegularTableSkeleton rows={rows} columns={4} />, []);

  const setVerifiedNumberId = useCallback((verifiedNumberId) => {
    selectedVerifiedNumberId.current = verifiedNumberId;
  }, []);

  const closePrompt = useCallback(() => updatePrompt({ open: false }), [updatePrompt]);

  const deleteVerifiedNumber = useCallback(() => {
    if (!online) return;

    dispatchOtherReplay(deleteVerifiedNumber);
    destroyVerifiedNumber(selectedVerifiedNumberId.current)
      .then(() => {
        onDelete(selectedVerifiedNumberId.current);
        closePrompt();
      })
      .catch((error) => error);
  }, [closePrompt, destroyVerifiedNumber, onDelete, online]);

  const showDeletePopup = useCallback(() => {
    updatePrompt({
      open: true,
      callback: deleteVerifiedNumber,
      headerText: "Delete verified number",
      disableWith: online ? undefined : "Yes",
      message: "Are you sure you want to delete this verified number"
    });
  }, [deleteVerifiedNumber, online, updatePrompt]);

  const renderVerifiedNumberHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">#</div>
          <div className="table-cell">Number</div>
          <div className="table-cell">Verified On</div>
          <div className="table-cell">Verified By</div>
          <div className="table-cell">Actions</div>
        </div>
      </div>
    );
  }, []);

  const renderVerifiedNumberRow = useCallback(
    (index) => {
      const verifiedNumber = data.verified_number[verifiedNumberIds[index]];
      const member = data.member[verifiedNumber.attributes.member_id];

      return (
        <div className="table-row" key={verifiedNumber.id}>
          <div className="table-cell">
            <b>{index + 1}</b>
          </div>
          <div className="table-cell">{verifiedNumber.attributes.friendly_name}</div>
          <div className="table-cell">{formatTableDate(verifiedNumber.attributes.created_at)}</div>
          <div className="table-cell">
            <div className="table-contact-group">
              <Image alt="team-member avatar" src={avatar1Image} className="table-contact-avatar team" />
              <span className="table-contact-name">{member.attributes.name}</span>
            </div>
          </div>
          <div className="table-cell has-options">
            <TableDropdown
              id={verifiedNumber.id}
              showDeletePopup={showDeletePopup}
              setVerifiedNumberId={setVerifiedNumberId}
            />
          </div>
        </div>
      );
    },
    [data, setVerifiedNumberId, showDeletePopup, verifiedNumberIds]
  );

  return (
    <section className="dashboard-wrapper">
      <Header auth={auth} online={online} onAdd={onAddVerifiedNumber} />
      <section className="dashboard-body">
        <section className="tab-content-wrapper is-opened">
          <Description />
          <div className="table-wrapper">
            <div
              className="table is-fullwidth is-hoverable"
              style={{
                height: `calc(100vh - ${alertHeight + headerHeight}px)`
              }}
            >
              <div className="table-body">
                <GroupedTable
                  loadMore={loadMore}
                  loading={isLoadingMore}
                  skeleton={renderSkeleton}
                  groupCounts={groupCounts}
                  isReachingEnd={isReachingEnd}
                  loaderRef={infiniteLoaderRef}
                  contentIds={verifiedNumberIds}
                  fixedItemHeight={tableRowHeight}
                  groupContent={renderVerifiedNumberHeader}
                  renderContentRow={renderVerifiedNumberRow}
                />
              </div>
            </div>
          </div>
        </section>
      </section>
    </section>
  );
};

Index.propTypes = {
  online: PropTypes.bool.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  getVerifiedNumbers: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  destroyVerifiedNumber: PropTypes.func.isRequired
};

export default connect(null, {
  updatePrompt,
  getVerifiedNumbers,
  destroyVerifiedNumber
})(Index);
