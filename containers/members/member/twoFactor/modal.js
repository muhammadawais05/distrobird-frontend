import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState } from "react";

import BackupCode from "./backUpCode";
import sendOtp from "../../../../actions/users/sendOtp";
import { dispatchOtherReplay } from "../../../../lib/object"; // todo do I need this
import confirmOtp from "../../../../actions/users/confirmOtp";
import disableTfa from "../../../../actions/users/disableTfa";
import Verify from "../../../common/numberVerification/verify";
import Confirm from "../../../common/numberVerification/confirm";
import generalNotification from "../../../../lib/notifications/general";
import { openToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";

const TwoFactorModal = ({
  auth,
  online,
  onClose,
  sendOtp,
  confirmOtp,
  openToastr,
  tfaEnabled,
  disableTfa,
  phoneNumber
}) => {
  const [params, setParams] = useState({});
  const [thirdStep, setThirdStep] = useState(false);
  const [formType, setFormType] = useState("verify");

  const onConfirm = (response) => {
    setParams(response);
    tfaEnabled ? onClose() : setFormType("back-up-code");
  };

  const onSubmit = (values) => {
    if (!online || !auth.organization?.id) return undefined;

    dispatchOtherReplay(onSubmit, values);

    return sendOtp(values)
      .then(() => {
        setParams({ phone_number: values.phone_number });
        openToastr(
          generalNotification({
            resource: "otp",
            notificationText: "Code has been sent"
          })
        );
        setFormType("confirm");
      })
      .catch(); // todo fill this out
  };

  return (
    <section className="relay-modal-wrapper">
      <div className={`payout-setup-modal relay-modal ${formType === "confirm" ? "verification" : ""}`}>
        <header className="relay-modal-header">
          {tfaEnabled && thirdStep ? (
            <div className="relay-modal-header-text">Enable two-factor authentication</div>
          ) : tfaEnabled ? (
            <div className="relay-modal-header-text">Disable two-factor authentication</div>
          ) : (
            <div className="relay-modal-header-text">Enable two-factor authentication</div>
          )}
          <div className="close-button" onClick={onClose}></div>
        </header>
        {formType === "verify" ? (
          <Verify
            auth={auth}
            online={online}
            onClose={onClose}
            onSubmit={onSubmit}
            disabled={tfaEnabled}
            phoneNumber={phoneNumber}
            label={
              tfaEnabled
                ? ""
                : "Whenever you sign in to your account, you'll need to enter both your password and also an OTP code sent to your mobile number."
            }
          />
        ) : (
          <>
            {formType === "confirm" ? (
              <Confirm
                auth={auth}
                params={params}
                online={online}
                onClose={onClose}
                onConfirm={onConfirm}
                verifyAction={onSubmit}
                tfaEnabled={tfaEnabled}
                setFormType={setFormType}
                setThirdStep={setThirdStep}
                action={tfaEnabled ? disableTfa : confirmOtp}
              />
            ) : (
              <BackupCode params={params} onClose={onClose} />
            )}
          </>
        )}
      </div>
    </section>
  );
};

TwoFactorModal.propTypes = {
  online: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  sendOtp: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  confirmOtp: PropTypes.func.isRequired,
  tfaEnabled: PropTypes.bool.isRequired,
  disableTfa: PropTypes.func.isRequired,
  phoneNumber: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { confirmOtp, sendOtp, disableTfa, openToastr })(TwoFactorModal);
