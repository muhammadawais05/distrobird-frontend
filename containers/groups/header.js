import PropTypes from "prop-types";
import { useCallback } from "react";

import { capitalize } from "../../lib/object";
import TaskAction from "../../components/taskAction";
import DialerAction from "../../components/dialerAction";
import SuspenseComponent from "../../components/suspense";
import LineSkeleton from "../../components/skeletons/common/line";

const Header = ({ auth, group, online, actionsNodeId, attrSelectorNodeId }) => {
  const renderGroup = useCallback(() => capitalize(group.attributes.name), [group?.attributes?.name]);

  const renderSkeleton = useCallback(() => <LineSkeleton width={150} height={30} />, []);

  return (
    <section className="dashboard-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">
                <SuspenseComponent hasData auth={auth} data={group} component={renderGroup} skeleton={renderSkeleton} />
              </span>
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
          <div id={actionsNodeId} className="level-item" />
          <div id={attrSelectorNodeId} className="level-item" />
        </div>
      </div>
    </section>
  );
};

Header.defaultProps = {
  group: undefined
};

Header.propTypes = {
  online: PropTypes.bool.isRequired,
  group: PropTypes.instanceOf(Object),
  actionsNodeId: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  attrSelectorNodeId: PropTypes.string.isRequired
};

export default Header;
