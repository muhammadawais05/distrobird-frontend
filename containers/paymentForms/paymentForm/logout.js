import PropTypes from "prop-types";

const Logout = ({ logout }) => (
  <div className="payment-addition-link-wrapper">
    <a className="payment-addition-link" onClick={logout}>
      Logout
    </a>
  </div>
);

Logout.propTypes = {
  logout: PropTypes.func.isRequired
};

export default Logout;
