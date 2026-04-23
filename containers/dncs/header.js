import PropTypes from "prop-types";

import TaskAction from "../../components/taskAction";
import DialerAction from "../../components/dialerAction";

const Headers = ({ auth, online, actionsNodeId }) => {
  return (
    <section className="dashboard-nav with-sub-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">DNC List</span>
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
          <div id={actionsNodeId} className="level-right" />
        </div>
      </div>
    </section>
  );
};

Headers.propTypes = {
  online: PropTypes.bool.isRequired,
  actionsNodeId: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Headers;
