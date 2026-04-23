import PropTypes from "prop-types";

const StartButton = ({ text, status, onClick, disabled }) => {
  return status === "incomplete" ? (
    <button type="button" onClick={onClick} disabled={disabled} className="button is-link">
      {text}
    </button>
  ) : null;
};

StartButton.defaultProps = {
  disabled: false
};

StartButton.propTypes = {
  disabled: PropTypes.bool,
  text: PropTypes.string.isRequired,
  onClick: PropTypes.func.isRequired,
  status: PropTypes.string.isRequired
};

export default StartButton;
