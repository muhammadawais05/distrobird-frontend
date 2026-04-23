import pluralize from "pluralize";
import PropTypes from "prop-types";

import Image from "../../components/image";
import avatar1Image from "../../public/images/avatar1.jpg";
import numberPlaceholderImage from "../../public/images/number-placeholder.svg";

const NumberGroupCard = ({ numberGroup, sourceable, assignable, onDelete }) => {
  // todo
  const renderAvatar = () => {
    return "avatarType" === "image" ? (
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
              <b>{numberGroup.attributes.name}</b>
            </span>
            <span className="channel-type-details-right">
              {pluralize("number", numberGroup.attributes.numbers_count, true)}
            </span>
          </p>

          <p className="assigned-teammember-info">
            <span className="info-head">Assigned to:</span>{" "}
            <span className="info-text">{assignable.attributes.name}</span>
          </p>
        </div>
        <div className="delete-entry" onClick={() => onDelete({ numberGroup, sourceable })} />
      </div>
    </div>
  );
};

NumberGroupCard.defaultProps = {
  sourceable: undefined
};

NumberGroupCard.propTypes = {
  onDelete: PropTypes.func.isRequired,
  sourceable: PropTypes.instanceOf(Object),
  assignable: PropTypes.instanceOf(Object).isRequired,
  numberGroup: PropTypes.instanceOf(Object).isRequired
};

export default NumberGroupCard;
