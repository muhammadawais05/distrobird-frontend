import PropTypes from "prop-types";

import { titleize } from "../../../lib/object";

const TaskPriority = ({ priority }) => {
  return (
    <div className={`task-priority-label ${priority}`}>
      {titleize(priority)}
    </div>
  );
};

TaskPriority.propTypes = { priority: PropTypes.string.isRequired };

export default TaskPriority;
