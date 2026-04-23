import PropTypes from "prop-types";

const TaskNote = ({ note }) => {
  return <p className="task-desc">{note} &nbsp;</p>;
};

TaskNote.defaultProps = {
  note: ""
};

TaskNote.propTypes = {
  note: PropTypes.string
};

export default TaskNote;
