import PropTypes from "prop-types";

const MarkAsCompleteButton = ({ status, onClick }) => {
  return status === "incomplete" ? (
    <button type="button" onClick={onClick} className="button is-outlined">
      Mark as Complete
    </button>
  ) : null;
};

MarkAsCompleteButton.propTypes = {
  onClick: PropTypes.func.isRequired,
  status: PropTypes.string.isRequired
};

export default MarkAsCompleteButton;
