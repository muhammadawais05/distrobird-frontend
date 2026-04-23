import PropTypes from "prop-types";

import Image from "../../../../components/image";
import confettiGifImage from "../../../../public/images/confetti.gif";
import setupCelebratoryImage from "../../../../public/images/setup-celebratory.svg";

const AllDone = ({ onClose }) => (
  <>
    <div className="relay-modal-body form-body">
      <Image
        src={setupCelebratoryImage}
        alt="setup celebratory illustration"
        className="campaign-summary-illustration"
      />
      <h6 className="relay-modal-head">All done!</h6>
      <Image className="confetti-gif" alt="celebratory confetti gif" src={confettiGifImage} />
    </div>
    <footer className="relay-modal-footer">
      <span />
      <button type="button" onClick={onClose} className="button is-link">
        Close
      </button>
    </footer>
  </>
);

AllDone.propTypes = {
  onClose: PropTypes.func.isRequired
};

export default AllDone;
