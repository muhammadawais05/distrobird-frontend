import PropTypes from "prop-types";

import TaskAction from "../../../components/taskAction";
import DialerAction from "../../../components/dialerAction";
import SuspenseComponent from "../../../components/suspense";
import LineSkeleton from "../../../components/skeletons/common/line";

const TeamHeader = ({ auth, team, online, handleAddMember, headerActionsNodeId }) => {
  return (
    <section className="dashboard-nav with-sub-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <SuspenseComponent
                hasData
                auth={auth}
                data={team}
                skeleton={() => <LineSkeleton height={30} width={180} />}
                component={() => <span className="section-title">{team.attributes.name}</span>}
              />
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
          <div className="level-item">
            <SuspenseComponent
              hasData
              auth={auth}
              data={team}
              skeleton={() => <LineSkeleton height={42} width={140} />}
              component={() => (
                <a onClick={handleAddMember} className="button is-rounded is-dark">
                  Add members
                </a>
              )}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

TeamHeader.defaultProps = {
  team: undefined
};

TeamHeader.propTypes = {
  online: PropTypes.bool.isRequired,
  team: PropTypes.instanceOf(Object),
  handleAddMember: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  headerActionsNodeId: PropTypes.string.isRequired
};

export default TeamHeader;
