import PropTypes from "prop-types";

const Footer = ({ previousStage, disabled, nextText, submitting }) => {
  return (
    <footer className="form-footer level">
      <div className="level-left">
        {previousStage ? (
          <div className="level-item">
            <button type="button" onClick={previousStage} className="back button is-small is-rounded is-outlined">
              Back
            </button>
          </div>
        ) : (
          <div className="level-item" />
        )}
      </div>
      <div className="level-right">
        <div className="level-item">
          <button
            type="submit"
            disabled={disabled}
            className={`next button is-small is-dark is-rounded${submitting ? " is-loading-custom" : ""}`}
          >
            {nextText}
          </button>
        </div>
      </div>
    </footer>
  );
};

Footer.defaultProps = {
  nextText: "Next",
  previousStage: undefined
};

Footer.propTypes = {
  nextText: PropTypes.string,
  previousStage: PropTypes.func,
  disabled: PropTypes.bool.isRequired,
  submitting: PropTypes.bool.isRequired
};

export default Footer;
