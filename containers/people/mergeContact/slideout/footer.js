import PropTypes from "prop-types";

const MergeContactFooter = ({ prev, next, submit, disabled, isFinalStage, showBackButton }) => (
  <footer className="form-footer level">
    <div className="level-left">
      <div className="level-item">
        {showBackButton ? (
          <button type="button" onClick={prev} className="back button is-small is-outlined is-rounded">
            Back
          </button>
        ) : (
          ""
        )}
      </div>
    </div>
    <div className="level-right">
      <div className="level-item">
        <button
          type="submit"
          disabled={disabled}
          onClick={isFinalStage ? submit : next}
          className="next button is-small is-dark is-rounded"
        >
          {isFinalStage ? "Save Contact" : "Next"}
        </button>
      </div>
    </div>
  </footer>
);

MergeContactFooter.defaultProps = {
  isFinalStage: false,
  showBackButton: false
};

MergeContactFooter.propTypes = {
  isFinalStage: PropTypes.bool,
  showBackButton: PropTypes.bool,
  next: PropTypes.func.isRequired,
  prev: PropTypes.func.isRequired,
  submit: PropTypes.func.isRequired,
  disabled: PropTypes.bool.isRequired
};

export default MergeContactFooter;
