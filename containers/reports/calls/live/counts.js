import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useEffect, useCallback } from "react";

import getPath from "../../../../config/url";
import { numberWithCommas2 } from "../../../../lib/number";
import SuspenseComponent from "../../../../components/suspense";
import { useWithSWR } from "../../../../components/swr/withSWR";
import { DISABLE_ALL_REVALIDATION } from "../../../../config/swr";
import getStatuses from "../../../../actions/reports/statuses/getStatuses";
import getLiveConferences from "../../../../actions/reports/conferences/getLiveConferences";
import LiveCountsSkeleton from "../../../../components/skeletons/reports/conferences/liveCounts";
import { secondsToMinutes, generateStatusStat } from "../../../../lib/resourceUtil/reports/conferences";

const LiveCounts = ({ auth, online, canRead, getStatuses, setRefreshCounts, getLiveConferences }) => {
  const mutateStatusesStat = useRef();
  const mutateActiveCallStat = useRef();
  const activeCallStatParams = useMemo(() => ({ type: "for_stats" }), []);

  const conferencesbaseUrl = useMemo(() => {
    if (auth.organization?.id && canRead) {
      return getPath("liveConferencesPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [canRead, auth.organization?.id]);

  const statusesbaseUrl = useMemo(() => {
    if (auth.organization?.id && canRead) {
      return getPath("statusReportsPath", {
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [canRead, auth.organization?.id]);

  const setActiveCallStatCallbacks = ({ mutateData }) => {
    mutateActiveCallStat.current = mutateData;
  };

  const setStatusesStatCallbacks = ({ mutateData }) => {
    mutateStatusesStat.current = mutateData;
  };

  const callStat = useWithSWR({
    auth,
    online,
    baseUrl: conferencesbaseUrl,
    fetcher: getLiveConferences,
    params: activeCallStatParams,
    config: DISABLE_ALL_REVALIDATION,
    setCallbacks: setActiveCallStatCallbacks
  });

  const statusStat = useWithSWR({
    auth,
    online,
    fetcher: getStatuses,
    baseUrl: statusesbaseUrl,
    config: DISABLE_ALL_REVALIDATION,
    setCallbacks: setStatusesStatCallbacks
  });

  useEffect(() => {
    setRefreshCounts(() => {
      mutateStatusesStat.current({}, true);
      mutateActiveCallStat.current({}, true);
    });
  }, [setRefreshCounts]);

  const renderCounts = useCallback(() => {
    const { attributes } = Object.values(callStat.data.conference)[0];
    const averageWaitingTime = attributes.inbound_calls_count
      ? attributes.waiting_period_total / attributes.inbound_calls_count || 0
      : 0;
    const stat = generateStatusStat(statusStat.data);
    return (
      <>
        <div className="report-block has-6">
          <div className="level-item has-text-centered">
            <h3 className="data-head">
              {numberWithCommas2(attributes.inbound_calls_count + attributes.outbound_calls_count)}
            </h3>
            <p className="data-text">Active calls</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">{numberWithCommas2(attributes.inbound_calls_count)}</h3>
            <p className="data-text">Inbound</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">{numberWithCommas2(attributes.outbound_calls_count)}</h3>
            <p className="data-text">Outbound</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">{numberWithCommas2(attributes.ivr_calls_count)}</h3>
            <p className="data-text">In IVR</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">{numberWithCommas2(attributes.waiting_calls_count)}</h3>
            <p className="data-text">Queue</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">{secondsToMinutes(averageWaitingTime)}</h3>
            <p className="data-text">Avg. wait time</p>
          </div>
        </div>
        <div className="report-block has-6">
          <div className="level-item has-text-centered">
            <h3 className="data-head">{stat.online ? numberWithCommas2(stat.online) : 0}</h3>
            <p className="data-text">Reps online</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">{stat.offline ? numberWithCommas2(stat.offline) : 0}</h3>
            <p className="data-text">Reps offline</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">{stat.ready ? numberWithCommas2(stat.ready) : 0}</h3>
            <p className="data-text">Reps in ready status</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">{stat.on_call ? numberWithCommas2(stat.on_call) : 0}</h3>
            <p className="data-text">Reps in calls</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">{stat.in_acw ? numberWithCommas2(stat.in_acw) : 0}</h3>
            <p className="data-text">Reps in ACW</p>
          </div>
          <div className="level-item has-text-centered">
            <h3 className="data-head">{stat.on_pause ? numberWithCommas2(stat.on_pause) : 0}</h3>
            <p className="data-text">Reps on pause</p>
          </div>
        </div>
      </>
    );
  }, [callStat, statusStat]);

  return (
    <div className="reports-wrapper free-form">
      <SuspenseComponent
        hasData
        auth={auth}
        component={renderCounts}
        skeleton={LiveCountsSkeleton}
        data={!callStat.isValidating && !statusStat.isValidating && callStat.data ? statusStat.data : undefined}
      />
    </div>
  );
};

LiveCounts.propTypes = {
  online: PropTypes.bool.isRequired,
  canRead: PropTypes.bool.isRequired,
  getStatuses: PropTypes.func.isRequired,
  setRefreshCounts: PropTypes.func.isRequired,
  getLiveConferences: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getLiveConferences, getStatuses })(LiveCounts);
