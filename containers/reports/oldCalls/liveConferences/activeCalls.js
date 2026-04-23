import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useState } from "react";

import Image from "../../../../components/image";
import { formatTableTime } from "../../../../lib/dateUtil";
import updateCallData from "../../../../actions/calls/updateCallData";
import QueryFilter from "../../../../components/queryBuilder/queryFilter";
import { normalizePersonPayload } from "../../../../lib/resourceUtil/call";
import GroupedTable from "../../../../components/infiniteLoader/groupedTable";
import provisionConference from "../../../../actions/conferences/provisionConference";
import createMemberStatus from "../../../../actions/memberStatuses/createMemberStatus";
import RegularTableSkeleton from "../../../../components/skeletons/table/regularTable";
import { capitalize, tableRowHeight, getTableWrapperHeight } from "../../../../lib/object";

const queryFilterParams = { page: "active_calls_page" };

const ActiveCalls = ({
  auth,
  online,
  setParams,
  activeCalls,
  activeCallIds,
  updateCallData,
  currentCallData,
  activeCallsData,
  createMemberStatus,
  provisionConference,
  client: telnyxClient
}) => {
  const [bargeInMode, setBargeInMode] = useState("barge"); // barge, monitor or whisper

  const groupCounts = useMemo(() => {
    return activeCallIds.length ? [activeCallIds.length] : [];
  }, [activeCallIds.length]);

  const renderActiveCallsSkeleton = (rows = 5) => {
    return <RegularTableSkeleton rows={rows} columns={5} />;
  };

  const onFilterChange = ({ validFilters, params }) => {
    if (validFilters) setParams(params);
  };

  const setCurrentCallData = (data) => {
    updateCallData({ currentCallData: data });
  };

  const bargeIn = (id) => {
    if (!online || currentCallData || !telnyxClient) return;

    setCurrentCallData({});
    const {
      attributes: { source_name, channel_name }
    } = activeCallsData.conference[id];
    provisionConference({
      conference_id: id,
      mode: bargeInMode,
      call_action: "barge_in"
    })
      .then((response) => {
        if (response?.data?.success) {
          setCurrentCallData(normalizePersonPayload(response.data.call));
          telnyxClient.newCall({
            callerNumber: source_name,
            destinationNumber: channel_name
          });
        } else {
          setCurrentCallData(undefined);
        }
      })
      .catch(() => {
        createMemberStatus({ call_status: "free" });
        setCurrentCallData(undefined);
      });
  };

  const renderActiveCallsTableHeader = () => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">Time</div>
          <div className="table-cell">Teammate</div>
          <div className="table-cell">Direction</div>
          <div className="table-cell">Contact</div>
          <div className="table-cell">Actions</div>
        </div>
      </div>
    );
  };

  const renderActiveCallsTableRow = (index) => {
    const conference = activeCallsData.conference[activeCallIds[index]];
    const {
      id,
      attributes: { direction, channel_name, created_at, member_name }
    } = conference;
    return (
      <div className="table-row" key={id}>
        <div className="table-cell">{formatTableTime(created_at)}</div>
        <div className="table-cell">{member_name || "--"}</div>
        <div className="table-cell">
          <div className="table-icon-group">
            <Image alt="" className="call-icon" src={`/images/${direction}-call-arrow.svg`} />
            <p className="table-icon-desc">{capitalize(direction)}</p>
          </div>
        </div>
        <div className="table-cell">{channel_name}</div>
        <div className="table-cell">
          <button
            type="button"
            onClick={() => bargeIn(id)}
            className="button is-small is-outlined"
            disabled={!online || !!currentCallData || !telnyxClient}
          >
            Listen
          </button>
        </div>
      </div>
    );
  };

  const renderEmptyState = () => (
    <section className="illustration-wrapper mid">
      <h3 className="empty-state-header">No on-going calls.</h3>
    </section>
  );

  const { loadMore, isReachingEnd, isLoadingMore } = activeCalls;

  const isEmpty = isReachingEnd && !activeCallIds.length;

  return (
    <div className="reports-content-wrapper">
      <div className="reports-content-block col-12 row-5">
        <div className="block-header">
          <h6 className="header-text">
            <b>Active calls</b>
          </h6>
          <div className="right" />
        </div>
        <div className="block-body">
          <div className="table-options-wrapper">
            <div className="table-options-group level">
              <div className="level-left filters-section delete-people">
                <QueryFilter auth={auth} online={online} onChange={onFilterChange} params={queryFilterParams} />
              </div>
            </div>
          </div>
          <div
            className={`table-wrapper${isEmpty ? " is-empty" : ""}`}
            style={{
              height: isEmpty ? undefined : getTableWrapperHeight(activeCallIds.length)
            }}
          >
            {isEmpty ? (
              renderEmptyState()
            ) : (
              <div className="table no-checkboxes is-fullwidth is-hoverable">
                <div className="table-body">
                  <GroupedTable
                    loadMore={loadMore}
                    loading={isLoadingMore}
                    groupCounts={groupCounts}
                    contentIds={activeCallIds}
                    isReachingEnd={isReachingEnd}
                    fixedItemHeight={tableRowHeight}
                    skeleton={renderActiveCallsSkeleton}
                    groupContent={renderActiveCallsTableHeader}
                    renderContentRow={renderActiveCallsTableRow}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const mapStateToProps = ({ telnyxClient: { client }, call: { currentCallData } }) => {
  return {
    client,
    currentCallData
  };
};

ActiveCalls.defaultProps = {
  client: null,
  currentCallData: undefined
};

ActiveCalls.propTypes = {
  online: PropTypes.bool.isRequired,
  setParams: PropTypes.func.isRequired,
  client: PropTypes.instanceOf(Object),
  updateCallData: PropTypes.func.isRequired,
  createMemberStatus: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  currentCallData: PropTypes.instanceOf(Object),
  provisionConference: PropTypes.func.isRequired,
  activeCalls: PropTypes.instanceOf(Object).isRequired,
  activeCallIds: PropTypes.instanceOf(Array).isRequired,
  activeCallsData: PropTypes.instanceOf(Object).isRequired
};

export default connect(mapStateToProps, {
  updateCallData,
  createMemberStatus,
  provisionConference
})(ActiveCalls);
