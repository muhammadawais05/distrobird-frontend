import dayjs from "dayjs";
import PropTypes from "prop-types";

const TaskDueDate = ({ dueDateTime }) => {
  return (
    <p className="task-due">
      <span className="task-due-head">Due: </span>
      <span className="task-due-item">
        {dayjs(dueDateTime).format("MMMM D, YYYY - hh:mm A")}
      </span>
    </p>
  );
};

TaskDueDate.propTypes = {
  dueDateTime: PropTypes.string.isRequired
};

export default TaskDueDate;
