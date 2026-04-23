import PropTypes from "prop-types";

const PaymentFormFooter = ({
  next,
  prev,
  submit,
  disabled,
  isFinalStage,
  showBackButton
}) => (
  <footer className="form-footer level">
    <div className="level-left">
      <div className="level-item">
        {showBackButton ? (
          <button
            type="button"
            onClick={prev}
            className="back button is-small is-outlined"
          >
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
          type="button"
          disabled={disabled}
          onClick={isFinalStage ? submit : next}
          className="next button is-small is-link"
        >
          {isFinalStage ? "Save Payment Form" : "Next"}
        </button>
      </div>
    </div>
  </footer>
);

PaymentFormFooter.defaultProps = {
  isFinalStage: false,
  showBackButton: false
};

PaymentFormFooter.propTypes = {
  isFinalStage: PropTypes.bool,
  showBackButton: PropTypes.bool,
  next: PropTypes.func.isRequired,
  prev: PropTypes.func.isRequired,
  submit: PropTypes.func.isRequired,
  disabled: PropTypes.bool.isRequired
};

export default PaymentFormFooter;
