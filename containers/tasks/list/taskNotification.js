import PropTypes from "prop-types";
import { connect } from "react-redux";

import { removeToastr } from "../../../reducers/toastrBox/toastrBoxReducer";

const TaskNotification = ({ removeToastr, componentId, pubNubTaskData }) => {
  const handleDelete = () => {
    const data = {
      id: componentId,
      resource: "tasks"
    };
    removeToastr(data);
  };

  return (
    <article className="notification-card for-incoming-call">
      <div className="notification-details-wrapper">
        <i className="fas fa-times notification-close" onClick={handleDelete} />
        <p>Task Type: {pubNubTaskData.task_type}</p>
      </div>
    </article>
  );
};

TaskNotification.propTypes = {
  removeToastr: PropTypes.func.isRequired,
  componentId: PropTypes.string.isRequired,
  pubNubTaskData: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = (state) => {
  const {
    task,
    toastrBox: { notifications }
  } = state;
  return {
    tasks: notifications.tasks,
    pubNubTaskData: task.pubNubTaskData
  };
};

const mapDispatchToProps = (dispatch) => ({
  removeToastr: (data) => dispatch(removeToastr(data))
});

export default connect(mapStateToProps, mapDispatchToProps)(TaskNotification);
