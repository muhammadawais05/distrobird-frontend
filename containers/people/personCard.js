import PropTypes from "prop-types";

import Image from "../../components/image";

// TODO update this to support showing email and/or phone number like this http://taiwo.blog/relay_ui/automations-create-sequence-modal-2.html
const PersonCard = ({ person, cancel }) => (
  <div className="customer-card input-sub-group">
    {person.imageUrl ? (
      <Image alt="customer avatar" src={person.imageUrl} className="customer-avatar" />
    ) : (
      <div className="customer-avatar avatar-placeholder">{person.initial?.toUpperCase() || "#"}</div>
    )}
    <div className="customer-details">
      <h6 className="customer_title">{person.name}</h6>
      <div className="customer-info-wrapper">
        <p className="customer-info">
          Channel: <span className="customer-info-desc">{person.channel}</span>
        </p>
      </div>
    </div>
    {cancel && <div className="delete-entry" onClick={cancel} />}
  </div>
);

PersonCard.defaultProps = {
  cancel: undefined
};

PersonCard.propTypes = {
  cancel: PropTypes.func,
  person: PropTypes.instanceOf(Object).isRequired
};

export default PersonCard;
