import PropTypes from "prop-types";
import { useRef, useEffect, useCallback } from "react";

import LiveCounts from "./counts";
import ActiveCalls from "./activeCalls";
import ActiveCallsByTeams from "./activeCallsByTeams";

const LiveStats = ({ auth, online, canRead, setRefresh }) => {
  const refreshCounts = useRef();
  const refreshActiveCalls = useRef();
  const refreshActiveCallsByTeams = useRef();

  const setRefreshCounts = useCallback((fn) => {
    refreshCounts.current = fn;
  }, []);

  const setRefreshActiveCalls = useCallback((fn) => {
    refreshActiveCalls.current = fn;
  }, []);

  const setRefreshActiveCallsByTeams = useCallback((fn) => {
    refreshActiveCallsByTeams.current = fn;
  }, []);

  useEffect(() => {
    setRefresh(() => {
      refreshCounts.current();
      refreshActiveCalls.current();
      refreshActiveCallsByTeams.current();
    });
  }, [setRefresh]);

  return (
    <section className="live-calls reports tab-content-wrapper is-opened">
      <section className="table-options-wrapper for-reports">
        <div className="table-options-group level has-text">
          <div className="level-left filters-section has-text">
            <div className="level-item">
              <p className="filter-text">View stats about active calls on the system</p>
            </div>
          </div>
        </div>
      </section>
      <div>&nbsp;</div>
      <section className="reports-container">
        <LiveCounts auth={auth} online={online} canRead={canRead} setRefreshCounts={setRefreshCounts} />
        <div className="reports-content-wrapper">
          <ActiveCalls auth={auth} online={online} canRead={canRead} setRefreshActiveCalls={setRefreshActiveCalls} />
          <ActiveCallsByTeams
            auth={auth}
            online={online}
            canRead={canRead}
            setRefreshActiveCallsByTeams={setRefreshActiveCallsByTeams}
          />
        </div>
      </section>
    </section>
  );
};

LiveStats.propTypes = {
  online: PropTypes.bool.isRequired,
  canRead: PropTypes.bool.isRequired,
  setRefresh: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default LiveStats;
