import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useCallback } from "react";

import SmsStats from "./smsStats";
import CallStats from "./callStats";
import EmailStats from "./emailStats";
import AudiencesStats from "./audiencesStats";
import Portal from "../../../../components/portal";
import getSequenceStats from "../../../../actions/sequences/getSequenceStats";

const SequenceStats = ({ auth, online, sequenceId, getSequenceStats, headerActionsNodeId }) => {
  const refreshSmsStats = useRef();
  const refreshCallStats = useRef();
  const refreshEmailStats = useRef();
  const refreshAudienceStats = useRef();

  const setRefreshSmsStats = useCallback((fn) => {
    refreshSmsStats.current = fn;
  }, []);

  const setRefreshCallStats = useCallback((fn) => {
    refreshCallStats.current = fn;
  }, []);

  const setRefreshEmailStats = useCallback((fn) => {
    refreshEmailStats.current = fn;
  }, []);

  const setRefreshAudienceStats = useCallback((fn) => {
    refreshAudienceStats.current = fn;
  }, []);

  const refresh = useCallback(() => {
    refreshSmsStats.current?.();
    refreshCallStats.current?.();
    refreshEmailStats.current?.();
    refreshAudienceStats.current?.();
  }, []);

  return (
    <>
      <Portal id={headerActionsNodeId} childClass="level-item">
        <button type="button" onClick={refresh} className="button is-link">
          <span>Refresh</span>
        </button>
      </Portal>
      <section className="reports-container">
        <div className="reports-content-wrapper">
          <AudiencesStats
            auth={auth}
            online={online}
            sequenceId={sequenceId}
            fetcher={getSequenceStats}
            setRefresh={setRefreshAudienceStats}
          />
          <EmailStats
            auth={auth}
            online={online}
            sequenceId={sequenceId}
            fetcher={getSequenceStats}
            setRefresh={setRefreshEmailStats}
          />
          <SmsStats
            auth={auth}
            online={online}
            sequenceId={sequenceId}
            fetcher={getSequenceStats}
            setRefresh={setRefreshSmsStats}
          />
          <CallStats
            auth={auth}
            online={online}
            sequenceId={sequenceId}
            fetcher={getSequenceStats}
            setRefresh={setRefreshCallStats}
          />
        </div>
      </section>
    </>
  );
};

SequenceStats.defaultProps = {
  sequenceId: undefined
};

SequenceStats.propTypes = {
  sequenceId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  getSequenceStats: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  headerActionsNodeId: PropTypes.string.isRequired
};

export default connect(null, { getSequenceStats })(SequenceStats);
