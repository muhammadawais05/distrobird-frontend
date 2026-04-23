import PropTypes from "prop-types";

import TaskNote from "../taskNote";
import TaskType from "../taskType";
import Completed from "../completed";
import PersonInfo from "../personInfo";
import TaskPriority from "../taskPriority";
import TaskActionDropdown from "../taskActionDropdown";
import MarkAsCompleteButton from "../markAsCompleteButton";

const MeetingTask = ({
  auth,
  task,
  person,
  online,
  channels,
  deleteTask,
  onComplete,
  clearbitData,
  openEditModal,
  openCreateModal,
  compareTaskByHeader
}) => {
  const { attributes } = task;
  return (
    <div
      className={`task-card ${
        attributes.status === "completed" ? " complete" : ""
      }`}
    >
      <div className="task-card-header">
        <PersonInfo
          task={task}
          person={person}
          channels={channels}
          clearbitData={clearbitData}
        />
        <TaskType taskType={attributes.task_type} />
      </div>
      <TaskNote note={attributes.note} />
      <div className="task-actions">
        <MarkAsCompleteButton status={attributes.status} onClick={onComplete} />
        <Completed status={attributes.status} />
        <TaskActionDropdown
          auth={auth}
          task={task}
          online={online}
          deleteTask={deleteTask}
          openEditModal={openEditModal}
          openCreateModal={openCreateModal}
          compareTaskByHeader={compareTaskByHeader}
        />
        <TaskPriority priority={attributes.priority} />
      </div>
    </div>
  );
};
MeetingTask.defaultProps = {
  person: undefined,
  channels: undefined,
  clearbitData: undefined
};
MeetingTask.propTypes = {
  online: PropTypes.bool.isRequired,
  person: PropTypes.instanceOf(Object),
  onComplete: PropTypes.func.isRequired,
  deleteTask: PropTypes.func.isRequired,
  channels: PropTypes.instanceOf(Object),
  openEditModal: PropTypes.func.isRequired,
  clearbitData: PropTypes.instanceOf(Object),
  openCreateModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  task: PropTypes.instanceOf(Object).isRequired,
  compareTaskByHeader: PropTypes.func.isRequired
};

export default MeetingTask;
