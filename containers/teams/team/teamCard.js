import PropTypes from "prop-types";
import { useCallback } from "react";

import { getImageOrIcon } from "../../../lib/resourceUtil/people";

const TeamCard = ({ id, title, label, members, membersCount, onClick }) => {
  const onDelete = useCallback(
    () => onClick({ id, title, assignableType: "team" }),
    [id, title, onClick]
  );

  return (
    <div className="channel-type-block">
      <div className="assigned-teammember-avatar-wrapper">
        {members.map((member) =>
          getImageOrIcon(
            {
              initial: member.attributes.name[0],
              colorCode: member.attributes.color_code,
              imageUrl: member.attributes.profile_picture_thumbnail
            },
            "assigned-teammember-avatar",
            "assigned-teammember-avatar avatar-placeholder"
          )
        )}
        {membersCount > members.length && (
          <div className="assigned-teammember-count">{`${
            membersCount - members.length
          }+`}</div>
        )}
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

TeamCard.propTypes = {
  id: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  onClick: PropTypes.func.isRequired,
  membersCount: PropTypes.number.isRequired,
  members: PropTypes.instanceOf(Array).isRequired
};

export default TeamCard;
