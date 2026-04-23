import { useState } from "react";
import PropTypes from "prop-types";
import { connect } from "react-redux";

import Image from "../../components/image";
import confirmEmail from "../../actions/auth/confirmEmail";
import confettiImage from "../../public/images/confetti.svg";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import OnboardingWrapper from "../../components/auth/onboardingWrapper";
import emailConfirmationImage from "../../public/images/email-confirmation.png";

const ConfirmEmail = ({ online, auth, logoUrl, openToastr, confirmEmail }) => {
  const [isResending, setIsResending] = useState(false);

  // TODO change this add skeleton
  if (!auth.user) return "loading";
  const { name } = auth.user.attributes;

  const onResendEmail = () => {
    if (!online || isResending) return undefined;

    setIsResending(true);
    return confirmEmail({ email: auth.user.attributes.email })
      .then(() => {
        openToastr(
          generalNotification({
            resource: "confirmEmail",
            notificationText: "Email sent"
          })
        );
      })
      .catch(() => {}) // TODO add error handling?
      .finally(() => setIsResending(false));
  };

  return (
    <OnboardingWrapper
      logoUrl={logoUrl}
      onboardingImgAlt=""
      onboardingImage={emailConfirmationImage}
      onboardingImgClassname="onboarding-main-illustration vert-ct"
      renderWelcome={() => <h1 className="onboarding-main-title">Welcome aboard, {name.split(" ")[0]}</h1>}
    >
      <div className="onboarding-content-wrapper">
        <div className="onboarding-content-form-card">
          <div className="onboarding-content-form-card">
            <h3 className="">
              You've got mail! &nbsp;
              <Image src={confettiImage} alt="" />
            </h3>
            <p className="onboarding-content-form-sub">
              We've sent a confirmation email to{" "}
              <b>{auth.user.attributes.unconfirmed_email || auth.user.attributes.email}</b>. Please follow the link in
              the email to continue to dashboard
            </p>

            <p className="onboarding-notif-txt">
              Didn't get the email? Check your spam
              <br />
              folder or{" "}
              <a onClick={onResendEmail} className={isResending ? "disabled" : ""}>
                resend
              </a>
            </p>
          </div>
        </div>
      </div>
    </OnboardingWrapper>
  );
};

ConfirmEmail.propTypes = {
  online: PropTypes.bool.isRequired,
  logoUrl: PropTypes.string.isRequired,
  confirmEmail: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { confirmEmail, openToastr })(ConfirmEmail);
