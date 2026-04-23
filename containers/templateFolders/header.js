import PropTypes from "prop-types";

import TaskAction from "../../components/taskAction";
import DialerAction from "../../components/dialerAction";
import SuspenseComponent from "../../components/suspense";
import LineSkeleton from "../../components/skeletons/common/line";
import { TEMPLATES_HEADER_ACTIONS_NODE_ID } from "../../lib/resourceUtil/templates";

const TemplateFolderHeader = ({ auth, online, templateFolder }) => {
  return (
    <section className="dashboard-nav">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p className="subtitle">
              <span className="section-title">
                <SuspenseComponent
                  hasData
                  auth={auth}
                  data={templateFolder}
                  component={() => templateFolder.attributes.name}
                  skeleton={() => <LineSkeleton height={30} width={260} />}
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
          <div id={TEMPLATES_HEADER_ACTIONS_NODE_ID} className="level-item" />
        </div>
      </div>
    </section>
  );
};

TemplateFolderHeader.defaultProps = {
  templateFolder: undefined
};

TemplateFolderHeader.propTypes = {
  online: PropTypes.bool.isRequired,
  templateFolder: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired
};

export default TemplateFolderHeader;
