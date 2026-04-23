import PropTypes from "prop-types";
import { useMemo } from "react";

import TaskAction from "../../../components/taskAction";
import { checkMemberCan } from "../../common/can/member";
import DialerAction from "../../../components/dialerAction";
import SuspenseComponent from "../../../components/suspense";
import { CREATE_TAGS } from "../../../config/ability/constants";
import LineSkeleton from "../../../components/skeletons/common/line";

const CREATE_ACTIONS = [CREATE_TAGS];

const Component = ({ auth, online, toggleCreateModal }) => {
  const canCreate = useMemo(() => checkMemberCan({ auth, actions: CREATE_ACTIONS }), [auth]);

  const handleCreateClick = () => toggleCreateModal();

  return (
    <section className="dashboard-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title header-title">Tags</span>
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
            <SuspenseComponent
              auth={auth}
              skeleton={() => <LineSkeleton height={42} width={150} />}
              component={() =>
                canCreate && (
                  <button type="button" className="button is-link" onClick={handleCreateClick}>
                    Create tag&nbsp;&nbsp;
                  </button>
                )
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  toggleCreateModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Component;
