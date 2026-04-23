import PropTypes from "prop-types";

import Image from "../../../components/image";
import emptyInvitiesImage from "../../../public/images/empty-invitees.svg";

const IntegrationSuccess = ({ onCloseModal, nextStep }) => {
  return (
    <>
      <div className="relay-modal-body form-body">
        <Image
          src={emptyInvitiesImage}
          className="campaign-summary-illustration"
          alt="mapped attributes success illustration"
        />
        <h6 className="relay-modal-head">Awesome! Your integration has been enabled!</h6>
        <p className="relay-modal-info">
          You've successfully enabled the NGP Van Integration. You can proceed to importing list now or close and do
          that later
        </p>
      </div>
      <footer className="relay-modal-footer">
        <button type="button" className="button is-outlined" onClick={onCloseModal}>
          Close
        </button>
        {nextStep && (
          <button type="button" className="button is-link" onClick={nextStep}>
            Proceed to Import List
          </button>
        )}
      </footer>
    </>
  );
};

IntegrationSuccess.propTypes = {
  nextStep: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired
};

export default IntegrationSuccess;
