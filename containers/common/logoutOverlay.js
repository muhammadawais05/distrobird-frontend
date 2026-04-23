import PropTypes from "prop-types";
import { connect } from "react-redux";

const LogoutOverlay = ({ signingOut }) => (signingOut ? <div className="logout-overlay" /> : null);

LogoutOverlay.defaultProps = {
  signingOut: false
};

LogoutOverlay.propTypes = { signingOut: PropTypes.bool };

const mapStateToProps = ({ auth: { signingOut } }) => ({
  signingOut
});

export default connect(mapStateToProps)(LogoutOverlay);
