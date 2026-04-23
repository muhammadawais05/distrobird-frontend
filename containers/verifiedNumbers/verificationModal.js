import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useCallback } from "react";

import Verify from "../common/numberVerification/verify";
import Confirm from "../common/numberVerification/confirm";
import confirmOtp from "../../actions/verifiedNumbers/confirmOtp";
import generalNotification from "../../lib/notifications/general";
import { doNothing, dispatchOtherReplay } from "../../lib/object"; // todo do I need this
import verifyNumber from "../../actions/verifiedNumbers/verifyNumber";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";

const TwoFactorModal = ({ auth, onAdd, openToastr, online, onClose, confirmOtp, verifyNumber }) => {
  const [params, setParams] = useState({});
  const [formType, setFormType] = useState("verify");

  const onConfirm = useCallback(
    (response) => {
      setParams(response);
      onAdd(response);
      onClose();
    },
    [onAdd, onClose]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online || !auth.organization?.id) return undefined;

      dispatchOtherReplay(onSubmit, values);

      return verifyNumber({
        phone_number: values.phone_number,
        verification_method: values.verification_method
      })
        .then(() => {
          setParams({ ...values });
          setFormType("confirm");
          openToastr(
            generalNotification({
              resource: "otp",
              notificationText: "Code has been sent"
            })
          );
        })
        .catch(doNothing); // todo fill this out
    },
    [auth.organization?.id, online, verifyNumber]
  );

  return (
    <section className="relay-modal-wrapper">
      <div className={`payout-setup-modal relay-modal ${formType === "confirm" ? "verification" : ""}`}>
        <header className="relay-modal-header">
          <div className="relay-modal-header-text">Verify number</div>
          <div className="close-button" onClick={onClose} />
        </header>
        {formType === "verify" ? (
          <Verify
            auth={auth}
            validateNumber
            showAssignable
            online={online}
            onClose={onClose}
            onSubmit={onSubmit}
            showVerificationMethod
          />
        ) : (
          <Confirm
            auth={auth}
            params={params}
            online={online}
            onClose={onClose}
            action={confirmOtp}
            onConfirm={onConfirm}
            showUseDifferentNumber
            verifyAction={onSubmit}
            setFormType={setFormType}
          />
        )}
      </div>
    </section>
  );
};

TwoFactorModal.propTypes = {
  onAdd: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  confirmOtp: PropTypes.func.isRequired,
  verifyNumber: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { confirmOtp, verifyNumber, openToastr })(TwoFactorModal);
