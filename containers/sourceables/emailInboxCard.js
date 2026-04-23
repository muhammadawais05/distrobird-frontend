import PropTypes from "prop-types";

import Image from "../../components/image";
import avatar1Image from "../../public/images/avatar1.jpg";
import numberPlaceholderImage from "../../public/images/number-placeholder.svg";

const EmailInboxCard = ({ onDelete, sourceable, assignable, emailInbox }) => {
  // todo
  const renderAvatar = () => {
    return "sadas" === "image" ? (
      <Image src={avatar1Image} alt="assigned team-member avatar" className="assigned-teammember-avatar" />
    ) : (
      <Image alt="" className="assigned-teammember-avatar" src={numberPlaceholderImage} />
    );
  };

  return (
    <div className="input-sub-group">
      <div className="channel-type-block">
        <div className="assigned-teammember-avatar-wrapper">{/* {renderAvatar()} */}</div>
        <div className="channel-type-details-wrapper">
          <p className="channel-type-details">
            <span className="channel-type-details-left">
              <b>{emailInbox.attributes.source}</b>
            </span>
          </p>
          <p className="assigned-teammember-info">
            <span className="info-head">Assigned to:</span>{" "}
            <span className="info-text">{assignable.attributes.name}</span>
          </p>
        </div>
        <div className="delete-entry" onClick={() => onDelete({ emailInbox, sourceable })} />
      </div>
    </div>
  );
};

EmailInboxCard.defaultProps = {
  sourceable: undefined
};

EmailInboxCard.propTypes = {
  onDelete: PropTypes.func.isRequired,
  sourceable: PropTypes.instanceOf(Object),
  assignable: PropTypes.instanceOf(Object).isRequired,
  emailInbox: PropTypes.instanceOf(Object).isRequired
};

export default EmailInboxCard;
