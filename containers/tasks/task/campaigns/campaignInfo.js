import PropTypes from "prop-types";

import TaskDueDate from "../taskDueDate";

const CampaignInfo = ({ task, taskable, sequence }) => {
  const { attributes } = task;

  return (
    <div className="task-owner-group">
      <div className="task-owner-avatar-group">
        <div className="task-owner-avatar avatar-placeholder">{sequence.attributes.name[0].toUpperCase()}</div>
      </div>
      <div className="task-details">
        <div className="task-owner-name-group">{`${sequence.attributes.name} - ${taskable.attributes.title}`}</div>
        <TaskDueDate dueDateTime={attributes.due_date_time_raw} />
      </div>
    </div>
  );
};

CampaignInfo.propTypes = {
  task: PropTypes.instanceOf(Object).isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired,
  taskable: PropTypes.instanceOf(Object).isRequired
};

export default CampaignInfo;
