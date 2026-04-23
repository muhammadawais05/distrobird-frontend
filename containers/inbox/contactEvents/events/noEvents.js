import PropTypes from "prop-types";

import Image from "../../../../components/image";
import emptyInboxImage from "../../../../public/images/inbox-empty.png";

const NoEvents = ({ onOpenComposeModal }) => (
  <section className="illustration-wrapper">
    <Image width={401} alt="" className="empty-state-illustration" src={emptyInboxImage} />
    <h3 className="empty-state-header">No conversation</h3>
    <div className="empty-state-button-wrapper">
      <button type="button" className="button is-link" onClick={onOpenComposeModal}>
        Compose message
      </button>
    </div>
  </section>
);

NoEvents.propTypes = {
  onOpenComposeModal: PropTypes.func.isRequired
};

export default NoEvents;
