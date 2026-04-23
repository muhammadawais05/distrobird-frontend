import PropTypes from "prop-types";

import TaskAction from "../../components/taskAction";
import DialerAction from "../../components/dialerAction";
import SuspenseComponent from "../../components/suspense";
import LineSkeleton from "../../components/skeletons/common/line";

const Component = ({ auth, online, canCreate, handleCreateModal }) => {
  return (
    <section className="dashboard-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title header-title">Call Purposes</span>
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
          {canCreate && (
            <div className="level-item">
              <SuspenseComponent
                auth={auth}
                skeleton={() => <LineSkeleton height={42} width={150} />}
                component={() => (
                  <button
                    type="button"
                    className="button is-rounded is-dark"
                    onClick={() => canCreate && handleCreateModal()}
                  >
                    Add purpose&nbsp;&nbsp;
                  </button>
                )}
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  canCreate: PropTypes.bool.isRequired,
  handleCreateModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Component;
