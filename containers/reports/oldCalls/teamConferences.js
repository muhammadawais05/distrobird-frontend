import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useCallback, useEffect, useMemo } from "react";

import getPath from "../../../config/url";
import EmptyState from "../../../components/empty";
import { tableRowHeight } from "../../../lib/object";
import { numberWithCommas2 } from "../../../lib/number";
import { formatTableDate } from "../../../lib/dateUtil";
import useWithSwrPages from "../../../components/swr/withSwrPages";
import QueryFilter from "../../../components/queryBuilder/queryFilter";
import GroupedTable from "../../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../../components/skeletons/table/regularTable";
import getDailyConferences from "../../../actions/reports/conferences/getDailyConferences";
import { secondsToMinutes, generateDailyCallStat } from "../../../lib/resourceUtil/reports/conferences";

const queryFilterParams = { page: "team_call_stats_page" };

const TeamStats = ({ auth, online, canViewReports, getDailyConferences }) => {
  const [refreshing, setRefreshing] = useState(false);
  const [params, setParams] = useState({ type: "for_teams" });

  const onFilterChange = useCallback(({ validFilters, params }) => {
    if (validFilters) setParams({ ...params, type: "for_teams" });
  }, []);

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id) return "";

    return getPath("dailyConferencesPath", {
      organization_id: auth.organization?.id
    }).as;
  }, [auth.organization?.id]);

  const fetchOn = useCallback(() => {
    if (canViewReports) return true;

    throw "cannot view call reports";
  }, [canViewReports]);

  const { data, reset, isRefreshing, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    params,
    baseUrl,
    fetchOn,
    resource: "conference",
    fetcher: getDailyConferences
  });

  const conferenceIds = useMemo(() => {
    return Object.keys(data?.conference || {});
  }, [data?.conference]);

  const groupCounts = useMemo(() => {
    return conferenceIds.length ? [conferenceIds.length] : [];
  }, [conferenceIds.length]);

  useEffect(() => {
    setRefreshing(isRefreshing);
  }, [isRefreshing]);

  const renderSkeleton = (rows = 5) => {
    return <RegularTableSkeleton rows={rows} columns={15} />;
  };

  const renderEmptyState = useCallback(() => <EmptyState type="daily-call-stat" />, []);

  const renderTableHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">Date</div>
          <div className="table-cell">Team name</div>
          <div className="table-cell"># of members</div>
          <div className="table-cell">Inbound</div>
          <div className="table-cell">Avg. Inbound duration</div>
          <div className="table-cell">Answered calls</div>
          <div className="table-cell">% answered within SLA</div>
          <div className="table-cell">Missed calls</div>
          <div className="table-cell">Callbacks</div>
          <div className="table-cell">Not called back</div>
          <div className="table-cell">Declined calls</div>
          <div className="table-cell">Avg. wait time</div>
          <div className="table-cell">Avg. time in IVR</div>
          <div className="table-cell">Outbound</div>
          <div className="table-cell">Avg. Outbound duration</div>
        </div>
      </div>
    );
  }, []);

  const renderTableRow = useCallback(
    (index) => {
      const conference = data.current.conference[conferenceIds.length[index]];
      const { attributes } = conference;
      const stat = generateDailyCallStat(attributes);
      return (
        <div className="table-row" key={conference.id}>
          <div className="table-cell">{formatTableDate(attributes.created_at)}</div>
          <div className="table-cell">{attributes.team_name}</div>
          <div className="table-cell">{attributes.team_members_count}</div>
          <div className="table-cell">{numberWithCommas2(stat.inbound_calls_count)}</div>
          <div className="table-cell">{secondsToMinutes(stat.average_inbound_call_duration)}</div>
          <div className="table-cell">{numberWithCommas2(stat.answered_calls_count)}</div>
          <div className="table-cell">{stat.percentage_calls_answered_within_sla_count}</div>
          <div className="table-cell">{numberWithCommas2(stat.missed_calls_count)}</div>
          <div className="table-cell">{numberWithCommas2(stat.callback_requests_count)}</div>
          <div className="table-cell">{numberWithCommas2(stat.pending_callback_requests_count)}</div>
          <div className="table-cell">{numberWithCommas2(stat.declined_calls_count)}</div>
          <div className="table-cell">{secondsToMinutes(stat.average_waiting_time)}</div>
          <div className="table-cell">{secondsToMinutes(stat.average_ivr_time)}</div>
          <div className="table-cell">{numberWithCommas2(stat.outbound_calls_count)}</div>
          <div className="table-cell">{secondsToMinutes(stat.average_outbound_call_duration)}</div>
        </div>
      );
    },
    [conferenceIds.length, data]
  );

  const refresh = () => {
    if (!online || refreshing) return;

    reset();
  };

  return (
    <section className="daily-stats reports tab-content-wrapper is-opened">
      <section className="table-options-wrapper for-reports">
        <div className="table-options-group level">
          <div className="level-left filters-section people">
            <QueryFilter auth={auth} online={online} params={queryFilterParams} onChange={onFilterChange} />
          </div>
          <div className="level-right">
            {canViewReports && (
              <div className="level-item">
                <button type="button" onClick={refresh} disabled={refreshing} className="button is-link">
                  {refreshing ? "Refreshing" : "Refresh"}
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
      <div className="table-wrapper">
        <div className="table fixed-width no-checkboxes is-fullwidth is-hoverable">
          <div className="table-body">
            <GroupedTable
              loadMore={loadMore}
              loading={isLoadingMore}
              skeleton={renderSkeleton}
              groupCounts={groupCounts}
              contentIds={conferenceIds}
              isReachingEnd={isReachingEnd}
              fixedItemHeight={tableRowHeight}
              groupContent={renderTableHeader}
              renderContentRow={renderTableRow}
              noContentRenderer={renderEmptyState}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

TeamStats.propTypes = {
  online: PropTypes.bool.isRequired,
  canViewReports: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getDailyConferences: PropTypes.func.isRequired
};

export default connect(null, { getDailyConferences })(TeamStats);
