import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useState, useEffect } from "react";

import StatusStat from "./statusStat";
import ActiveCalls from "./activeCalls";
import getPath from "../../../../config/url";
import ActiveCallStat from "./activeCallStat";
import ActiveCallsByTeam from "./activeCallsByTeams";
import { useWithSWR } from "../../../../components/swr/withSWR";
import { DISABLE_ALL_REVALIDATION } from "../../../../config/swr";
import makeGetReversedIds from "../../../../selectors/reversedIds";
import useWithSwrPages from "../../../../components/swr/withSwrPages";
import getStatuses from "../../../../actions/reports/statuses/getStatuses";
import getLiveConferences from "../../../../actions/reports/conferences/getLiveConferences";

const LiveCalls = ({ auth, online, getStatuses, canViewReports, getLiveConferences }) => {
  const activeCallsData = useRef();
  const activeCallIds = useRef([]);
  const statusesbaseUrl = useRef("");
  const onActiveCallsReset = useRef();
  const mutateStatusesStat = useRef();
  const conferencesbaseUrl = useRef("");
  const mutateActiveCallStat = useRef();
  const activeCallsByTeamData = useRef();
  const activeCallsByTeamIds = useRef([]);
  const onActiveCallsByTeamReset = useRef();
  const getReversedIds = useRef(makeGetReversedIds());
  const activeCallStatParams = useRef({ type: "for_stats" });
  const activeCallsByTeamParams = useRef({ type: "for_teams" });

  const [refreshing, setRefreshing] = useState(false);
  const [activeCallsParams, setActiveCallsParams] = useState({});

  if (conferencesbaseUrl.current === "" && auth.organization?.id) {
    conferencesbaseUrl.current = getPath("liveConferencesPath", {
      organization_id: auth.organization.id
    }).as;
  }

  if (statusesbaseUrl.current === "" && auth.organization?.id) {
    statusesbaseUrl.current = getPath("statusReportsPath", {
      organization_id: auth.organization.id
    }).as;
  }

  const setActiveCallStatCallbacks = ({ mutateData }) => {
    mutateActiveCallStat.current = mutateData;
  };

  const setActiveCallsCallbacks = (callbacks) => {
    onActiveCallsReset.current = callbacks.reset;
  };

  const setActiveCallsByTeamCallbacks = (callbacks) => {
    onActiveCallsByTeamReset.current = callbacks.reset;
  };

  const setStatusesStatCallbacks = ({ mutateData }) => {
    mutateStatusesStat.current = mutateData;
  };

  const fetchOn = () => {
    if (canViewReports) return true;

    throw "cannot view call reports";
  };

  const callStat = useWithSWR({
    auth,
    online,
    fetchOn,
    fetcher: getLiveConferences,
    config: DISABLE_ALL_REVALIDATION,
    baseUrl: conferencesbaseUrl.current,
    params: activeCallStatParams.current,
    setCallbacks: setActiveCallStatCallbacks
  });

  const statusStat = useWithSWR({
    auth,
    online,
    fetchOn,
    fetcher: getStatuses,
    config: DISABLE_ALL_REVALIDATION,
    baseUrl: statusesbaseUrl.current,
    setCallbacks: setStatusesStatCallbacks
  });

  const onActiveCallsData = (data) => {
    activeCallsData.current = data;
    activeCallIds.current = getReversedIds.current(data.conference);
  };

  const activeCalls = useWithSwrPages({
    auth,
    online,
    fetchOn,
    resource: "conference",
    params: activeCallsParams,
    onData: onActiveCallsData,
    fetcher: getLiveConferences,
    baseUrl: conferencesbaseUrl.current,
    setCallbacks: setActiveCallsCallbacks
  });

  const onActiveCallsByTeamData = (data) => {
    activeCallsByTeamData.current = data;
    activeCallsByTeamIds.current = getReversedIds.current(data.conference);
  };

  const activeCallsByTeam = useWithSwrPages({
    auth,
    online,
    fetchOn,
    resource: "conference",
    fetcher: getLiveConferences,
    onData: onActiveCallsByTeamData,
    baseUrl: conferencesbaseUrl.current,
    params: activeCallsByTeamParams.current,
    setCallbacks: setActiveCallsByTeamCallbacks
  });

  useEffect(() => {
    setRefreshing(
      callStat.isValidating || statusStat.isValidating || activeCalls.isRefreshing || activeCallsByTeam.isRefreshing
    );
  }, [callStat.isValidating, activeCalls.isRefreshing, activeCallsByTeam.isRefreshing, statusStat.isValidating]);

  const refresh = () => {
    if (!online || refreshing) return;

    onActiveCallsReset.current();
    mutateStatusesStat.current({});
    mutateActiveCallStat.current({});
    onActiveCallsByTeamReset.current();
  };

  return (
    <section className="live-calls reports tab-content-wrapper is-opened">
      <section className="table-options-wrapper for-reports">
        <div className="table-options-group level">
          <div className="level-left filters-section has-text people">
            <div className="level-item">
              <p className="filter-text">View stats about active calls on the system</p>
            </div>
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
      <section className="reports-container">
        <ActiveCallStat auth={auth} callStat={callStat} />
        <StatusStat auth={auth} statusStat={statusStat} />
        <ActiveCalls
          auth={auth}
          online={online}
          activeCalls={activeCalls}
          setParams={setActiveCallsParams}
          activeCallIds={activeCallIds.current}
          activeCallsData={activeCallsData.current}
        />
        <ActiveCallsByTeam
          activeCallsByTeam={activeCallsByTeam}
          activeCallsByTeamIds={activeCallsByTeamIds.current}
          activeCallsByTeamData={activeCallsByTeamData.current}
        />
      </section>
    </section>
  );
};

LiveCalls.propTypes = {
  online: PropTypes.bool.isRequired,
  getStatuses: PropTypes.func.isRequired,
  canViewReports: PropTypes.bool.isRequired,
  getLiveConferences: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getLiveConferences, getStatuses })(LiveCalls);
