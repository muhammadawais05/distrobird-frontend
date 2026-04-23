import PropTypes from "prop-types";

const Completed = ({ status }) => {
  return status === "completed" ? (
    <div className="task-complete-label">
      Completed <i className="fas fa-check" />
    </div>
  ) : null;
};

Completed.propTypes = { status: PropTypes.string.isRequired };

export default Completed;
