import PropTypes from "prop-types";
import { useCallback } from "react";

import { capitalize } from "../../lib/object";
import TaskAction from "../../components/taskAction";
import DialerAction from "../../components/dialerAction";
import SuspenceComponent from "../../components/suspense";
import LineSkeleton from "../../components/skeletons/common/line";

const Header = ({ auth, segment, online, actionsNodeId, attrSelectorNodeId }) => {
  const renderSegment = useCallback(() => capitalize(segment.attributes.name), [segment?.attributes?.name]);

  const renderSkeleton = useCallback(() => <LineSkeleton width={150} height={30} />, []);

  return (
    <section className="dashboard-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">
                <SuspenceComponent
                  hasData
                  auth={auth}
                  data={segment}
                  component={renderSegment}
                  skeleton={renderSkeleton}
                />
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
  segment: undefined
};

Header.propTypes = {
  online: PropTypes.bool.isRequired,
  segment: PropTypes.instanceOf(Object),
  actionsNodeId: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  attrSelectorNodeId: PropTypes.string.isRequired
};

export default Header;
