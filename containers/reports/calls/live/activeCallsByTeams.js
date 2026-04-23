import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useEffect, useCallback } from "react";

import getPath from "../../../../config/url";
import Image from "../../../../components/image";
import { numberWithCommas2 } from "../../../../lib/number";
import dncEmptyImage from "../../../../public/images/dnc-empty.png";
import useWithSwrPages from "../../../../components/swr/withSwrPages";
import GroupedTable from "../../../../components/infiniteLoader/groupedTable";
import { getTableWrapperHeight, tableRowHeight } from "../../../../lib/object";
import { secondsToMinutes } from "../../../../lib/resourceUtil/reports/conferences";
import RegularTableSkeleton from "../../../../components/skeletons/table/regularTable";
import getLiveConferences from "../../../../actions/reports/conferences/getLiveConferences";

const ActiveCallsByTeam = ({ auth, online, canRead, getLiveConferences, setRefreshActiveCallsByTeams }) => {
  const params = useMemo(() => ({ type: "for_teams" }), []);

  const baseUrl = useMemo(() => {
    if (auth.organization?.id && canRead) {
      return getPath("liveConferencesPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [canRead, auth.organization?.id]);

  const { loadMore, isReachingEnd, isLoadingMore, data, reset } = useWithSwrPages({
    auth,
    online,
    params,
    baseUrl,
    resource: "conference",
    fetcher: getLiveConferences
  });

  useEffect(() => {
    setRefreshActiveCallsByTeams(() => reset());
  }, [reset, setRefreshActiveCallsByTeams]);

  const activeCallsByTeamIds = useMemo(() => {
    return Object.keys(data?.conference || {});
  }, [data?.conference]);

  const groupCounts = useMemo(() => {
    return activeCallsByTeamIds.length ? [activeCallsByTeamIds.length] : [];
  }, [activeCallsByTeamIds.length]);

  const renderActiveCallsByTeamSkeleton = useCallback((rows = 3) => {
    return <RegularTableSkeleton rows={rows} columns={8} />;
  }, []);

  const renderActiveCallsByTeamTableHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">Team name</div>
          <div className="table-cell">Active calls</div>
          <div className="table-cell"># of members</div>
          <div className="table-cell">Inbound</div>
          <div className="table-cell">Outbound</div>
          <div className="table-cell">In IVR</div>
          <div className="table-cell">In Queue</div>
          <div className="table-cell">Avg. wait time</div>
        </div>
      </div>
    );
  }, []);

  const renderActiveCallsByTeamTableRow = useCallback(
    (index) => {
      const conference = data.conference[activeCallsByTeamIds[index]];
      const {
        attributes: {
          team_name: teamName,
          ivr_calls_count: ivrCallsCount,
          team_members_count: teamMembersCount,
          waiting_calls_count: waitingCallsCount,
          inbound_calls_count: inboundCallsCount,
          outbound_calls_count: outboundCallsCount,
          waiting_period_total: waitingPeriodTotal
        }
      } = conference;

      const averageWaitingTime = inboundCallsCount ? waitingPeriodTotal / inboundCallsCount || 0 : 0;

      return (
        <div className="table-row" key={conference.id}>
          <div className="table-cell">{teamName}</div>
          <div className="table-cell">{numberWithCommas2(inboundCallsCount + outboundCallsCount)}</div>
          <div className="table-cell">{numberWithCommas2(teamMembersCount)}</div>
          <div className="table-cell">{numberWithCommas2(inboundCallsCount)}</div>
          <div className="table-cell">{numberWithCommas2(outboundCallsCount)}</div>
          <div className="table-cell">{numberWithCommas2(ivrCallsCount)}</div>
          <div className="table-cell">{numberWithCommas2(waitingCallsCount)}</div>
          <div className="table-cell">{secondsToMinutes(averageWaitingTime)}</div>
        </div>
      );
    },
    [activeCallsByTeamIds, data.conference]
  );

  const renderEmptyState = () => (
    <div className="table-empty-box">
      <Image src={dncEmptyImage} alt="" />
      <br />
      <p>No on-going calls</p>
    </div>
  );

  return (
    <div>
      <h6 className="header-text">
        <b>Active calls by team</b>
      </h6>
      <div className="table-options-wrapper">
        <div className="table-options-group level has-text">
          <div className="level-left filters-section delete-contacts has-text">
            <div className="level-item">
              <p className="filter-text">View all active calls by team</p>
            </div>
          </div>
        </div>
      </div>
      <div>&nbsp;</div>
      <div className="table-wrapper">
        {activeCallsByTeamIds.length ? (
          <div
            className="table no-checkboxes is-fullwidth is-hoverable"
            style={{ height: getTableWrapperHeight(activeCallsByTeamIds.length) }}
          >
            <div className="table-body">
              <GroupedTable
                loadMore={loadMore}
                loading={isLoadingMore}
                groupCounts={groupCounts}
                isReachingEnd={isReachingEnd}
                fixedItemHeight={tableRowHeight}
                contentIds={activeCallsByTeamIds}
                noContentRenderer={renderEmptyState}
                skeleton={renderActiveCallsByTeamSkeleton}
                groupContent={renderActiveCallsByTeamTableHeader}
                renderContentRow={renderActiveCallsByTeamTableRow}
              />
            </div>
          </div>
        ) : (
          renderEmptyState()
        )}
      </div>
    </div>
  );
};

ActiveCallsByTeam.propTypes = {
  online: PropTypes.bool.isRequired,
  canRead: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getLiveConferences: PropTypes.func.isRequired,
  setRefreshActiveCallsByTeams: PropTypes.func.isRequired
};

export default connect(null, { getLiveConferences })(ActiveCallsByTeam);
