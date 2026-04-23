import PropTypes from "prop-types";

import TaskAction from "../../../components/taskAction";
import DialerAction from "../../../components/dialerAction";

const Headers = ({ auth, title, online, actionsNodeId }) => {
  return (
    <section className="dashboard-nav with-sub-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">{title} Widget</span>
            </p>
          </div>
        </div>
        <div className="level-right">
          <div
            className="level-item header-icon-wrapper qtip tip-bottom"
            data-tip="Tasks"
          >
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
  title: PropTypes.string.isRequired,
  actionsNodeId: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Headers;
