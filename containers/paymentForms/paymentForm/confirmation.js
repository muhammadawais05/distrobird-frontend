import PropTypes from "prop-types";

const Confirmation = ({ user }) => (
  <>
    <p className="payment-info-text top for-success">
      {`Thanks${
        user ? ` ${user.attributes.name || user.attributes.email}` : ""
      }! An email receipt has been sent to you. If you have any
      questions, please text 415-234-8981 or send an email to
      info@starkindustries.ng.`}
    </p>
    {user ? (
      <button type="button" className="button is-link is-black for-success">
        View Transaction History
      </button>
    ) : (
      ""
    )}
    <button type="button" className="button is-outlined is-black">
      I Want This On My Site
    </button>
  </>
);

Confirmation.defaultProps = {
  user: undefined
};

Confirmation.propTypes = {
  user: PropTypes.instanceOf(Object)
};

export default Confirmation;
