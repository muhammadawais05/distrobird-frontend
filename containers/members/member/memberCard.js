import PropTypes from "prop-types";

import Image from "../../../components/image";
import avatar1Image from "../../../public/images/avatar1.jpg";

const MemberCard = ({ id, title, label, onClick, colorCode }) => {
  const onDelete = () => onClick({ id, title, assignableType: "member" });

  return (
    <div className="channel-type-block">
      <div className="assigned-teammember-avatar-wrapper">
        <Image src={avatar1Image} alt="assigned team-member avatar" className="assigned-teammember-avatar" />
      </div>
      <div className="channel-type-details-wrapper">
        <p className="channel-type-details">
          <span className="channel-type-details-left">
            <b>{title}</b>
          </span>
        </p>
        <p className="assigned-teammember-info">
          <span className="info-head">{label}</span>
        </p>
      </div>
      <div onClick={onDelete} className="delete-entry" />
    </div>
  );
};

MemberCard.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  onClick: PropTypes.func.isRequired
};

export default MemberCard;
