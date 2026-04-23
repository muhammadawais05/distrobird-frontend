import PropTypes from "prop-types";
import { useState, useCallback } from "react";

import DistroModal from "../../components/modal";
import VerificationModal from "./verificationModal";
import TaskAction from "../../components/taskAction";
import DialerAction from "../../components/dialerAction";

const Header = ({ auth, online, onAdd }) => {
  const [showVerifyNumberModal, setShowVerifyNumberModal] = useState(false);

  const openVerifyNumberModal = () => setShowVerifyNumberModal(true);
  const closeVerifyNumberModal = useCallback(() => setShowVerifyNumberModal(false), []);

  const renderBuyNumberModal = useCallback(() => {
    return (
      <DistroModal open={showVerifyNumberModal} closeModal={closeVerifyNumberModal}>
        <VerificationModal auth={auth} onAdd={onAdd} online={online} onClose={closeVerifyNumberModal} />
      </DistroModal>
    );
  }, [auth, closeVerifyNumberModal, onAdd, online, showVerifyNumberModal]);

  return (
    <>
      {renderBuyNumberModal()}
      <section className="dashboard-nav">
        <div className="level">
          <div className="level-left">
            <div className="level-item">
              <p className="subtitle">
                <span className="section-title">Verified Numbers</span>
              </p>
            </div>
          </div>

          <div className="level-right">
            <div className="level-item header-icon-wrapper qtip tip-bottom" data-tip="Tasks">
              <TaskAction auth={auth} />
            </div>
            <div className="level-item">
              <DialerAction auth={auth} online={online} />
            </div>

            <div className="level-item">
              <a onClick={openVerifyNumberModal} className="button is-rounded is-dark">
                Verify Number
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

Header.propTypes = {
  onAdd: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Header;
