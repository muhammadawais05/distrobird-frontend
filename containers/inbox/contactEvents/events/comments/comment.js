import dayjs from "dayjs";
import PropTypes from "prop-types";
import isToday from "dayjs/plugin/isToday";
import { useState, useCallback } from "react";
import isYesterday from "dayjs/plugin/isYesterday";
import { connect, useDispatch } from "react-redux";
import relativeTime from "dayjs/plugin/relativeTime";

import Edit from "./edit";
import Actions from "./actions";
import Reactions from "./reactions";
import Attachment from "./attachment";
import { getImageOrIcon } from "../../../../../lib/resourceUtil/people";
import createOrDestroyReaction from "../../../../../actions/reactions/createOrDestroyReaction";

dayjs.extend(isToday);
dayjs.extend(isYesterday);
dayjs.extend(relativeTime);

const Comment = ({
  online,
  comment,
  members,
  memberId,
  reactions,
  nextComment,
  organizationId,
  onReactionData,
  previousComment,
  afterAddComment,
  afterUpdateComment,
  afterRemoveComment
}) => {
  let isTop;
  let isSame;
  let isLast;

  const [reacting, setReacting] = useState();
  const [showEdit, setShowEdit] = useState(false);

  const dispatch = useDispatch();

  const hasReactions = comment.attributes.reaction_ids?.length > 0;

  const formatDate = () => {
    let date = dayjs(comment.attributes.created_at);
    const time = date.format("h:mma");

    if (date.isToday()) {
      date = "Today";
    } else if (date.isYesterday()) {
      date = "Yesterday";
    } else {
      date = date.fromNow();
    }

    return `${date} • ${time}`;
  };

  const getClassName = () => {
    const sameAsPrev =
      previousComment?.attributes?.member_id === comment.attributes.member_id &&
      dayjs(previousComment.attributes.created_at).isSame(dayjs(comment.attributes.created_at), "minute");

    const sameAsNext =
      nextComment?.attributes?.member_id === comment.attributes.member_id &&
      dayjs(nextComment.attributes.created_at).isSame(dayjs(comment.attributes.created_at), "minute");

    let str = "";
    isSame = sameAsPrev || sameAsNext;
    isLast = sameAsPrev && !sameAsNext;
    isTop = !sameAsPrev && sameAsNext;
    if (isSame) str += "same-time";
    if (isTop) str += " top";
    if (sameAsPrev) str += " bottom";
    if (isLast) str += " last";
    return str;
  };

  const renderShow = () => (
    <>
      {(!isSame || (isSame && isTop)) && (
        <h6 className="comment-author-name">
          <b>{members[comment.attributes.member_id]?.attributes?.name}</b>
        </h6>
      )}
      <p className="comment-text" dangerouslySetInnerHTML={{ __html: comment.attributes.body }} />
      {(!isSame || (isSame && isLast)) && <p className="comment-date-time">{formatDate()}</p>}
    </>
  );

  const onAddReaction = useCallback(
    (e) => {
      if (!online || reacting) return;

      console.log("eeee", e);

      setReacting(e.id);
      dispatch(
        createOrDestroyReaction({
          skin: e.skin,
          emoji_id: e.id,
          reaction: e.native,
          unified: e.unified,
          comment_id: comment.id
        })
      )
        .then((res) => onReactionData(res, comment.id))
        .finally(() => setReacting());
    },
    [online, comment.id, reacting, onReactionData, dispatch]
  );

  const renderMemberIcon = () => {
    const m = members[comment.attributes.member_id];
    const obj = m
      ? {
          initial: m.attributes.name[0],
          colorCode: m.attributes.color_code,
          imageUrl: m.attributes.profile_picture_thumbnail
        }
      : {};
    const node = getImageOrIcon(obj, "comment-author-avatar", "comment-author-avatar avatar-placeholder");
    return <div className={`comment-avatar-wrapper ${obj.imageUrl ? "" : "has-placeholder"}`}>{node}</div>;
  };

  return (
    <div className={`comment-block-wrapper ${getClassName()}`}>
      <div className={`comment-block ${showEdit ? "has-editor" : ""}`}>
        {(!isSame || (isSame && isLast)) && renderMemberIcon()}
        <div className="comment-bubble">
          {showEdit ? (
            <Edit
              online={online}
              comment={comment}
              setShowEdit={setShowEdit}
              organizationId={organizationId}
              afterUpdateComment={afterUpdateComment}
            />
          ) : (
            renderShow()
          )}
        </div>
        {!showEdit && (
          <Actions
            online={online}
            comment={comment}
            setShowEdit={setShowEdit}
            hasReactions={hasReactions}
            onAddReaction={onAddReaction}
            reacting={reacting !== undefined}
            afterRemoveComment={afterRemoveComment}
          />
        )}
        {!showEdit && hasReactions && (
          <Reactions
            members={members}
            memberId={memberId}
            reacting={reacting}
            reactions={reactions}
            onAddReaction={onAddReaction}
            reactionIds={comment.attributes.reaction_ids}
          />
        )}
      </div>
      {comment.attributes.files_data.map((file) => (
        <Attachment file={file} key={file.id} online={online} comment={comment} afterAddComment={afterAddComment} />
      ))}
    </div>
  );
};

Comment.defaultProps = {
  nextComment: undefined,
  previousComment: undefined
};

Comment.propTypes = {
  online: PropTypes.bool.isRequired,
  memberId: PropTypes.string.isRequired,
  nextComment: PropTypes.instanceOf(Object),
  onReactionData: PropTypes.func.isRequired,
  afterAddComment: PropTypes.func.isRequired,
  organizationId: PropTypes.string.isRequired,
  afterRemoveComment: PropTypes.func.isRequired,
  previousComment: PropTypes.instanceOf(Object),
  afterUpdateComment: PropTypes.func.isRequired,
  comment: PropTypes.instanceOf(Object).isRequired,
  members: PropTypes.instanceOf(Object).isRequired,
  reactions: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({
  auth: {
    member: { id }
  },
  assignables: { members }
}) => ({ members, memberId: id });

export default connect(mapStateToProps)(Comment);
