import PropTypes from "prop-types";

import TaskAction from "../../components/taskAction";
import DialerAction from "../../components/dialerAction";

const CallsHeader = ({ auth, refresh, online, direction, refreshing }) => {
  return (
    <section className="dashboard-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">{direction === "inbound" ? "Inbound Calls" : "Outbound Calls"}</span>
            </p>
          </div>
        </div>
        <div className="level-right">
          <div data-tip="Tasks" className="level-item header-icon-wrapper qtip tip-bottom">
            <TaskAction auth={auth} />
          </div>
          <div className="level-item">
            <DialerAction auth={auth} online={online} />
          </div>
          <div className="level-item">
            <button
              type="button"
              onClick={refresh}
              disabled={refreshing}
              className={`button is-link ${refreshing ? " is-loading-custom" : ""}`}
            >
              <span>Refresh</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

CallsHeader.propTypes = {
  online: PropTypes.bool.isRequired,
  refresh: PropTypes.func.isRequired,
  refreshing: PropTypes.bool.isRequired,
  direction: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default CallsHeader;
