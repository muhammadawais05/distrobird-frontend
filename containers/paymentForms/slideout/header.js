import PropTypes from "prop-types";

const PaymentFormHeader = ({ closeCreatePaymentFormSlideOut, action }) => (
  <header className="slideout-header level">
    <div className="level-left">
      <div className="level-item tasks-title">
        <i className="fas fa-check" />
        {` ${action === "edit" ? "Edit" : "Create"} Payment Form`}
      </div>
    </div>
    <div className="level-right">
      <div className="level-item">
        <button
          type="button"
          className="button is-small is-outlined"
          onClick={closeCreatePaymentFormSlideOut}
        >
          Close
        </button>
      </div>
    </div>
  </header>
);

PaymentFormHeader.propTypes = {
  action: PropTypes.string.isRequired,
  closeCreatePaymentFormSlideOut: PropTypes.func.isRequired
};

export default PaymentFormHeader;
