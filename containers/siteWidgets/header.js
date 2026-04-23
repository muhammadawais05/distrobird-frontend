import PropTypes from "prop-types";

import Image from "../../components/image";
import TaskAction from "../../components/taskAction";
import DialerAction from "../../components/dialerAction";
import SuspenseComponent from "../../components/suspense";
import LineSkeleton from "../../components/skeletons/common/line";
import tooltipIconRedImage from "../../public/images/tooltip-icon-red.svg";

const Header = ({ auth, online, canCreate, openCreateModal }) => {
  return (
    <section className="dashboard-nav with-sub-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">Widgets</span>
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
            <SuspenseComponent
              auth={auth}
              skeleton={() => <LineSkeleton height={50} width={150} />}
              component={() => (
                <button
                  type="button"
                  className={`button is-dark is-rounded ${!canCreate ? "upgrade-dropdown disabled" : ""}`}
                  onClick={!canCreate ? null : openCreateModal}
                >
                  Create new widget
                  {!canCreate && (
                    <div className="upgrade-container as-tooltip">
                      <Image alt="no widget" src={tooltipIconRedImage} />
                      <div className="upgrade-dropdown-content bottom right">
                        <div className="upgrade-dropdown-body as-tooltip">
                          <p>You're not permitted to create a Widget</p>
                        </div>
                      </div>
                    </div>
                  )}
                </button>
              )}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

Header.propTypes = {
  online: PropTypes.bool.isRequired,
  canCreate: PropTypes.bool.isRequired,
  openCreateModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Header;
