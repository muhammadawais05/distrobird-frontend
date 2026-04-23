import PropTypes from "prop-types";

import TaskAction from "../../../components/taskAction";
import DialerAction from "../../../components/dialerAction";

const Header = ({ auth, online, headerActionsNodeId }) => {
  return (
    <section className="dashboard-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">Profile Settings</span>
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
          <div id={headerActionsNodeId} className="level-item" />
        </div>
      </div>
    </section>
  );
};

Header.defaultProps = {
  assignable: undefined
};

Header.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  headerActionsNodeId: PropTypes.string.isRequired
};

export default Header;
