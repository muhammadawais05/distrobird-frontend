import pluralize from "pluralize";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Fragment } from "react";

import { getImageOrIcon } from "../../../../../lib/resourceUtil/people";

const DISPLAYED_COMMENTERS = 2;

const Component = ({ members, render, contactEvent }) => {
  if (!contactEvent.attributes.first_two_commenter_ids?.length) return null;

  const renderCommentersCount = () => {
    const str =
      contactEvent.attributes.comment_members_count < DISPLAYED_COMMENTERS + 10
        ? contactEvent.attributes.comment_members_count - DISPLAYED_COMMENTERS
        : "9+";
    return (
      <div className="commenter has-count" key={str}>
        {str}
      </div>
    );
  };

  const renderMembers = () => {
    const ary = [];
    contactEvent.attributes.first_two_commenter_ids.forEach((mid) => {
      const member = members[mid];
      if (member) {
        ary.push(
          <Fragment key={member.id}>
            {getImageOrIcon(
              {
                initial: member.attributes.name[0],
                colorCode: member.attributes.color_code,
                imageUrl: member.attributes.profile_picture_thumbnail
              },
              "commenter avatar",
              "commenter avatar avatar-placeholder"
            )}
          </Fragment>
        );
      }
    });

    if (contactEvent.attributes.comment_members_count > DISPLAYED_COMMENTERS) ary.push(renderCommentersCount());

    return ary;
  };

  return (
    <div className="comments-reply-wrapper">
      <div className="commenter-wrapper">{renderMembers()}</div>
      {render({
        replies: "2 replies",
        commentsCount: pluralize("comment", contactEvent.attributes.comments_count, true)
      })}
    </div>
  );
};

Component.propTypes = {
  render: PropTypes.func.isRequired,
  members: PropTypes.instanceOf(Object).isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ assignables: { members } }) => ({ members });

export default connect(mapStateToProps)(Component);
