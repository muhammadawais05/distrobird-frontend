import PropTypes from "prop-types";
import useAppName from "../../../components/hooks/useAppName";

const Confirmation = ({ totalAmount, confirmationMessage }) => {
  const appName = useAppName();

  return (
    <>
      <section className="invoice-amount-wrapper">
        <h4 className="invoice-total-amount">
          <b>Payment Confirmed</b>
        </h4>
        <span className="invoice-due-date">
          Your payment of <b>{totalAmount}</b> was successful
        </span>
      </section>
      <footer className="invoice-footer">
        <p className="sender-message">{confirmationMessage}</p>
        <p className="sender-message">Want to text invoices to your customers?</p>
        <a href="/" className="button is-outlined">
          {`Try ${appName} for free`}
        </a>
      </footer>
    </>
  );
};

Confirmation.propTypes = {
  totalAmount: PropTypes.string.isRequired,
  confirmationMessage: PropTypes.string.isRequired
};

export default Confirmation;
