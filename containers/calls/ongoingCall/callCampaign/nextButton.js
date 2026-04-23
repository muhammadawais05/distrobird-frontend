import PropTypes from "prop-types";

const NextButton = ({ text, disabled, onClick }) => {
  return (
    <div className="floating-dialer-ex-actions">
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        className="button is-small floating-custom-btn is-rounded"
      >
        {text}
      </button>
    </div>
  );
};

NextButton.propTypes = {
  text: PropTypes.string.isRequired,
  onClick: PropTypes.bool.isRequired,
  disabled: PropTypes.bool.isRequired
};

export default NextButton;
