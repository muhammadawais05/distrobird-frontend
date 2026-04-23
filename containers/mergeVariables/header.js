import PropTypes from "prop-types";
import MergeVariableCreateModal from "./createModal";
import TaskAction from "../../components/taskAction";
import DialerAction from "../../components/dialerAction";

const Component = ({ auth, online, afterCreate }) => {
  const mergeVariableModal = () => {
    return <MergeVariableCreateModal auth={auth} online={online} addToMergeVariables={afterCreate} />;
  };

  return (
    <>
      <section className="dashboard-nav">
        <div className="level">
          <div className="level-left">
            <div className="level-item">
              <p className="subtitle">
                <span className="section-title header-title">Merge Variables</span>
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
            <div className="level-item">{mergeVariableModal()}</div>
          </div>
        </div>
      </section>
    </>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  afterCreate: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Component;
