import PropTypes from "prop-types";
import { useMemo } from "react";

import { numberWithCommas2 } from "../../../../lib/number";
import GroupedTable from "../../../../components/infiniteLoader/groupedTable";
import { getTableWrapperHeight, tableRowHeight } from "../../../../lib/object";
import { secondsToMinutes } from "../../../../lib/resourceUtil/reports/conferences";
import RegularTableSkeleton from "../../../../components/skeletons/table/regularTable";

const ActiveCallsByTeam = ({ activeCallsByTeam, activeCallsByTeamIds, activeCallsByTeamData }) => {
  const groupCounts = useMemo(() => {
    return activeCallsByTeamIds.length ? [activeCallsByTeamIds.length] : [];
  }, [activeCallsByTeamIds.length]);

  const renderActiveCallsByTeamSkeleton = (rows = 3) => {
    return <RegularTableSkeleton rows={rows} columns={8} />;
  };

  const renderActiveCallsByTeamTableHeader = () => {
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
          <div className="table-cell">Avg. waiting time</div>
        </div>
      </div>
    );
  };

  const renderActiveCallsByTeamTableRow = (index) => {
    const conference = activeCallsByTeamData.conference[activeCallsByTeamIds[index]];
    const { attributes } = conference;
    const {
      team_name,
      ivr_calls_count,
      team_members_count,
      waiting_calls_count,
      inbound_calls_count,
      outbound_calls_count,
      waiting_period_total
    } = attributes;

    const average_waiting_time = inbound_calls_count ? waiting_period_total / inbound_calls_count || 0 : 0;

    return (
      <div className="table-row" key={conference.id}>
        <div className="table-cell">{team_name}</div>
        <div className="table-cell">{numberWithCommas2(inbound_calls_count + outbound_calls_count)}</div>
        <div className="table-cell">{numberWithCommas2(team_members_count)}</div>
        <div className="table-cell">{numberWithCommas2(inbound_calls_count)}</div>
        <div className="table-cell">{numberWithCommas2(outbound_calls_count)}</div>
        <div className="table-cell">{numberWithCommas2(ivr_calls_count)}</div>
        <div className="table-cell">{numberWithCommas2(waiting_calls_count)}</div>
        <div className="table-cell">{secondsToMinutes(average_waiting_time)}</div>
      </div>
    );
  };

  const renderEmptyState = () => (
    <section className="illustration-wrapper mid">
      <h3 className="empty-state-header">No on-going calls.</h3>
    </section>
  );

  const { loadMore, isReachingEnd, isLoadingMore } = activeCallsByTeam;

  const isEmpty = isReachingEnd && !activeCallsByTeamIds.length;

  return (
    <div className="reports-content-wrapper">
      <div className="reports-content-block col-12 row-5">
        <div className="block-header">
          <h6 className="header-text">
            <b>Active calls by team</b>
          </h6>
          <div className="right" />
        </div>
        <div className="block-body">
          {!isEmpty && (
            <div className="table-options-wrapper">
              <div className="table-options-group level">
                <div className="level-left filters-section has-text delete-people">
                  <div className="level-item">
                    <p className="filter-text">View all active calls by team</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div
            className={`table-wrapper${isEmpty ? " is-empty" : ""}`}
            style={{
              height: isEmpty ? undefined : getTableWrapperHeight(activeCallsByTeamIds.length)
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
                    isReachingEnd={isReachingEnd}
                    fixedItemHeight={tableRowHeight}
                    contentIds={activeCallsByTeamIds}
                    skeleton={renderActiveCallsByTeamSkeleton}
                    groupContent={renderActiveCallsByTeamTableHeader}
                    renderContentRow={renderActiveCallsByTeamTableRow}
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

ActiveCallsByTeam.propTypes = {
  activeCallsByTeam: PropTypes.instanceOf(Object).isRequired,
  activeCallsByTeamIds: PropTypes.instanceOf(Array).isRequired,
  activeCallsByTeamData: PropTypes.instanceOf(Object).isRequired
};

export default ActiveCallsByTeam;
