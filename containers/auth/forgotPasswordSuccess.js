import PropTypes from "prop-types";
import { connect } from "react-redux";

import Image from "../../components/image";
import confettiImage from "../../public/images/confetti.svg";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import greenCircleCheckImage from "../../public/images/green-circle-check.svg";

const ForgotPasswordSuccess = ({ online, openToastr, values, onForgotPassword }) => {
  const notification = () => (
    <div className="notification-details-wrapper ">
      <p className="is-flexed">
        <Image src={greenCircleCheckImage} alt="green-check" />
        Your password reset email has been resent!
      </p>
    </div>
  );

  const handleResend = () => {
    if (!online) return;

    onForgotPassword(values);
    openToastr(
      generalNotification({
        component: notification,
        resource: "resetPassword"
      })
    );
  };

  return (
    <div className="onboarding-content-wrapper">
      <div className="onboarding-content-form-card">
        <h3>
          You{" ' "}ve got mail! &nbsp;
          <Image src={confettiImage} alt="" />
        </h3>
        <p className="onboarding-content-form-sub longer">
          Please check your email for instructions on how to reset your password.
          <br />
        </p>
        <p className="onboarding-notif-txt">
          Didn't get the email? Check your spam folder or{" "}
          <a onClick={handleResend}>
            <b>resend</b>
          </a>
        </p>
      </div>
    </div>
  );
};

ForgotPasswordSuccess.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  onForgotPassword: PropTypes.func.isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { openToastr })(ForgotPasswordSuccess);
