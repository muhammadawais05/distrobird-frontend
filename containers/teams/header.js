import PropTypes from "prop-types";

import { checkMemberCan } from "../common/can/member";
import TaskAction from "../../components/taskAction";
import DialerAction from "../../components/dialerAction";
import SuspenseComponent from "../../components/suspense";
import { CREATE_TEAMS } from "../../config/ability/constants";
import LineSkeleton from "../../components/skeletons/common/line";

const CREATE_ACTIONS = [CREATE_TEAMS];

const TeamsHeader = ({
  auth,
  online,
  triggerCreateTeam,
  handleInviteModal
}) => {
  const memberCanCreateTeams = checkMemberCan({
    auth,
    actions: CREATE_ACTIONS
  });

  return (
    <section className="dashboard-nav with-sub-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">Teams</span>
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
          <div className="level-item">
            <SuspenseComponent
              auth={auth}
              skeleton={() => <LineSkeleton height={42} width={150} />}
              component={() => (
                <a
                  onClick={handleInviteModal}
                  className="button is-rounded is-outlined is-dark"
                >
                  Invite members
                </a>
              )}
            />
          </div>
          <div className="level-item">
            <SuspenseComponent
              auth={auth}
              skeleton={() => <LineSkeleton height={42} width={150} />}
              component={() =>
                memberCanCreateTeams ? (
                  <a
                    onClick={triggerCreateTeam}
                    className="button is-rounded is-dark"
                  >
                    Create team
                  </a>
                ) : null
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
};

TeamsHeader.propTypes = {
  online: PropTypes.bool.isRequired,
  triggerCreateTeam: PropTypes.func.isRequired,
  handleInviteModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default TeamsHeader;
