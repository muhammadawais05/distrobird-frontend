import PropTypes from "prop-types";
import { useDispatch } from "react-redux";

import EmojiIcon from "./reactions/emojiIcon";
import Image from "../../../../../components/image";
import updatePrompt from "../../../../../actions/prompt/updatePrompt";
import destroyComment from "../../../../../actions/comments/destroyComment";
import editCommentImage from "../../../../../public/images/edit-comment.svg";
import deleteCommentImage from "../../../../../public/images/delete-comment.svg";

const Component = ({ online, comment, reacting, setShowEdit, hasReactions, onAddReaction, afterRemoveComment }) => {
  const dispatch = useDispatch();

  const onCommentDelete = () => {
    if (!online) return;

    dispatch(destroyComment(comment.id)).then((res) => {
      afterRemoveComment(comment.id, res);
      dispatch(updatePrompt({ open: false }));
    });
  };

  const onDelete = () => {
    dispatch(
      updatePrompt({
        open: true,
        callback: onCommentDelete,
        headerText: "Delete comment",
        disableWith: online ? undefined : "Yes",
        message: "Are you sure you want to delete this comment?"
      })
    );
  };

  const onEdit = () => setShowEdit(true);

  return (
    <div className="comment-actions-wrapper">
      {!hasReactions && (
        <EmojiIcon
          disabled={reacting}
          addEmoji={onAddReaction}
          imageClass="comment-action-icon add"
          dropdownClass="dropdown is-up comment-action"
          boxClass="dropdown-menu bubble-emoji is-opened"
        />
      )}
      <div onClick={onEdit} role="button" className="comment-action">
        <Image alt="edit comment icon" className="comment-action-icon" src={editCommentImage} />
      </div>
      <div onClick={onDelete} role="button" className="comment-action">
        <Image alt="delete comment icon" className="comment-action-icon" src={deleteCommentImage} />
      </div>
    </div>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  reacting: PropTypes.bool.isRequired,
  setShowEdit: PropTypes.func.isRequired,
  hasReactions: PropTypes.bool.isRequired,
  onAddReaction: PropTypes.func.isRequired,
  afterRemoveComment: PropTypes.func.isRequired,
  comment: PropTypes.instanceOf(Object).isRequired
};

export default Component;
