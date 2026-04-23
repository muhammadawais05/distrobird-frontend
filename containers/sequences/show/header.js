import PropTypes from "prop-types";

import TaskAction from "../../../components/taskAction";
import DialerAction from "../../../components/dialerAction";
import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";

const Header = ({ auth, online, sequence, actionsNodeId }) => {
  return (
    <section className="dashboard-nav with-sub-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">
                <SuspenseComponent
                  hasData
                  auth={auth}
                  data={sequence?.attributes?.name}
                  component={() => sequence.attributes.name}
                  skeleton={() => <LineSkeleton height={20} width={160} />}
                />
              </span>
            </p>
          </div>
        </div>
        <div id={actionsNodeId} className="level-right">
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

Header.defaultProps = {
  sequence: undefined
};

Header.propTypes = {
  online: PropTypes.bool.isRequired,
  sequence: PropTypes.instanceOf(Object),
  actionsNodeId: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Header;
