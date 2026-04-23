import PropTypes from "prop-types";

import TaskAction from "../../components/taskAction";
import DialerAction from "../../components/dialerAction";

const DashboardHeader = ({ auth, online }) => {
  return (
    <section className="dashboard-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">Dashboard</span>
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
        </div>
      </div>
    </section>
  );
};

DashboardHeader.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default DashboardHeader;
