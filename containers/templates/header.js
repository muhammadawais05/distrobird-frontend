import PropTypes from "prop-types";

import TaskAction from "../../components/taskAction";
import DialerAction from "../../components/dialerAction";
import { TEMPLATES_HEADER_ACTIONS_NODE_ID } from "../../lib/resourceUtil/templates";

const TemplatesHeader = ({ auth, online }) => {
  return (
    <section className="dashboard-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">Templates</span>
            </p>
          </div>
        </div>
        <div className="level-right">
          <div
            data-tip="Tasks"
            className="level-item header-icon-wrapper qtip tip-bottom"
          >
            <TaskAction auth={auth} />
          </div>
          <div className="level-item">
            <DialerAction auth={auth} online={online} />
          </div>
          <div id={TEMPLATES_HEADER_ACTIONS_NODE_ID} className="level-item" />
        </div>
      </div>
    </section>
  );
};

TemplatesHeader.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default TemplatesHeader;
