import PropTypes from "prop-types";

import TaskAction from "../../../components/taskAction";
import DialerAction from "../../../components/dialerAction";

const CallsHeader = ({ auth, refresh, online }) => {
  return (
    <section className="dashboard-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">Call Reports</span>
            </p>
          </div>
        </div>
        <div className="level-right">
          <div className="level-item header-icon-wrapper qtip tip-bottom" data-tip="Tasks">
            <TaskAction auth={auth} />
          </div>
          <div className="level-item">
            <DialerAction auth={auth} online={online} />
          </div>
          <div className="level-item">
            <button onClick={refresh} type="button" className="button is-link">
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
  auth: PropTypes.instanceOf(Object).isRequired
};

export default CallsHeader;
