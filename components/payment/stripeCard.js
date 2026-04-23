import PropTypes from "prop-types";
import { CardElement } from "@stripe/react-stripe-js";

const StripeCard = ({ cardError }) => {
  return (
    <>
      <CardElement hidePostalCode />
      {cardError && <p className="error-text">{cardError}</p>}
    </>
  );
};

StripeCard.defaultProps = { cardError: null };

StripeCard.propTypes = {
  cardError: PropTypes.string
};

export default StripeCard;
