import PropTypes from "prop-types";

import Footer from "./footer";
import Comment from "./comment";
import Input from "./mentions/input";

const Comments = ({
  online,
  cursor,
  comments,
  disabled,
  reactions,
  totalCount,
  renderAvatar,
  organizationId,
  contactEventId,
  onReactionData,
  afterAddComment,
  onCreateComment,
  afterUpdateComment,
  afterRemoveComment
}) => {
  return (
    <>
      <Input
        online={online}
        disabled={disabled}
        callback={onCreateComment}
        renderAvatar={renderAvatar}
        organizationId={organizationId}
      />
      <div className="conversation-comments-body">
        {comments.map((comment, i) => {
          const previousComment = i === 0 ? undefined : comments[[i - 1]];
          const nextComment = comments.length - 1 === i ? undefined : comments[[i + 1]];
          return (
            <Comment
              online={online}
              key={comment.id}
              comment={comment}
              reactions={reactions}
              nextComment={nextComment}
              organizationId={organizationId}
              onReactionData={onReactionData}
              afterAddComment={afterAddComment}
              previousComment={previousComment}
              afterRemoveComment={afterRemoveComment}
              afterUpdateComment={afterUpdateComment}
            />
          );
        })}
        <Footer
          online={online}
          cursor={cursor}
          totalCount={totalCount}
          currentCount={comments.length}
          contactEventId={contactEventId}
          afterAddComment={afterAddComment}
        />
      </div>
    </>
  );
};

Comments.defaultProps = {
  cursor: undefined
};

Comments.propTypes = {
  cursor: PropTypes.number,
  online: PropTypes.bool.isRequired,
  disabled: PropTypes.bool.isRequired,
  totalCount: PropTypes.number.isRequired,
  renderAvatar: PropTypes.func.isRequired,
  onReactionData: PropTypes.func.isRequired,
  afterAddComment: PropTypes.func.isRequired,
  onCreateComment: PropTypes.func.isRequired,
  organizationId: PropTypes.string.isRequired,
  contactEventId: PropTypes.string.isRequired,
  afterRemoveComment: PropTypes.func.isRequired,
  afterUpdateComment: PropTypes.func.isRequired,
  comments: PropTypes.instanceOf(Array).isRequired,
  reactions: PropTypes.instanceOf(Object).isRequired
};

export default Comments;
