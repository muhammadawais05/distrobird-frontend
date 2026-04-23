import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useCallback } from "react";

import TwoFactorModal from "./modal";
import DistroModal from "../../../../components/modal";
import verifyNumber from "../../../../actions/verifiedNumbers/verifyNumber";

const TwoFactor = ({ auth, online, phoneNumber }) => {
  const {
    user: { attributes }
  } = auth;

  const [showTfaModal, setShowTfaModal] = useState(false);

  const handleTfaModal = useCallback(() => setShowTfaModal(!showTfaModal), [showTfaModal]);

  const onCloseModal = useCallback(() => handleTfaModal(), [handleTfaModal]);

  const getInitialNumber = useCallback(
    () => (attributes.use_tfa ? attributes.tfa_phone_number : phoneNumber),
    [attributes.tfa_phone_number, attributes.use_tfa, phoneNumber]
  );

  const renderTfaModal = useCallback(() => {
    return (
      <DistroModal open={showTfaModal} closeModal={onCloseModal} modalClass="create-tag-modal relay-modal">
        <TwoFactorModal
          auth={auth}
          online={online}
          onClose={onCloseModal}
          tfaEnabled={attributes.use_tfa}
          phoneNumber={getInitialNumber()}
        />
      </DistroModal>
    );
  }, [auth, online, onCloseModal, showTfaModal, getInitialNumber, attributes.use_tfa]);

  return (
    <>
      {renderTfaModal()}
      {attributes.use_tfa ? (
        <div className="input-group">
          <button type="button" onClick={handleTfaModal} className="button is-rounded is-danger">
            Disable 2FA
          </button>
          <p className="help">
            <b>Number:</b>&nbsp;
            {`*** *** ${attributes.tfa_phone_number.substring(attributes.tfa_phone_number.length - 4)}`}
          </p>
        </div>
      ) : (
        <div className="input-group">
          <button type="button" onClick={handleTfaModal} className="button is-outlined is-rounded">
            Enable 2FA
          </button>
        </div>
      )}
    </>
  );
};

TwoFactor.propTypes = {
  online: PropTypes.bool.isRequired,
  phoneNumber: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { verifyNumber })(TwoFactor);
