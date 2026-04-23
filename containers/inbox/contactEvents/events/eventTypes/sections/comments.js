import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useMemo, useState, useCallback, useEffect } from "react";

import Comments from "../../comments";
import Input from "../../comments/mentions/input";
import CommentsSnapshot from "../../comments/snapshot";
import getComments from "../../../../../../actions/comments/getComments";
import Skeleton from "../../../../../../components/skeletons/inbox/comment";
import createComment from "../../../../../../actions/comments/createComment";
import useHandleComments from "../../../../../../components/hooks/inbox/useHandleComments";
import usePubnubCallback from "../../../../../../components/hooks/pubnub/usePubnubCallback";
import useHandleReactions from "../../../../../../components/hooks/inbox/useHandleReactions";
import { COMMENTS_PER_PAGE, getCommentImageOrIcon } from "../../../../../../lib/resourceUtil/inbox";

const Component = ({ auth, online, openComment, contactEvent, setOpenComment }) => {
  const dispatch = useDispatch();

  const [cursor, setCursor] = useState();
  const [comments, setComments] = useState({});
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [reactions, setReactions] = useState({});

  const commentsAry = useMemo(() => Object.values(comments).reverse(), [comments]);

  useEffect(() => {
    setOpenComment((state) => (state && commentsAry.length === 0 ? false : state));
  }, [commentsAry.length, setOpenComment]);

  const { onReactionData, onReactionEvent } = useHandleReactions({ setComments, setReactions });

  const { afterAddComment, afterUpdateComment, afterRemoveComment, onCommentEvent } = useHandleComments({
    comments,
    setCursor,
    setComments,
    setReactions,
    contactEvent
  });

  const onEvent = useCallback(
    ({ action, payload, type }) => {
      if (type === "reactions") {
        onReactionEvent({ action, payload });
      } else if (type === "comments") {
        onCommentEvent({ action, payload });
      }
    },
    [onCommentEvent, onReactionEvent]
  );

  usePubnubCallback({
    callback: onEvent,
    callbackKey: `${auth.member.attributes.channel_name}-comments-${contactEvent.id}`
  });

  const onCreateComment = useCallback(
    (values, callback) => {
      if (!online || sending) return;

      setSending(true);
      dispatch(createComment({ ...values, contact_event_id: contactEvent.id }))
        .then((res) => {
          afterAddComment(res);
          callback();
        })
        .finally(() => setSending(false));
    },
    [online, sending, dispatch, contactEvent.id, afterAddComment]
  );

  const onLoad = () => {
    if (!online) return;

    if (openComment) {
      setOpenComment(false);
      setLoading(false);
      setComments({});
      setReactions({});
    } else {
      setLoading(true);
      dispatch(getComments({ per_page: COMMENTS_PER_PAGE, contact_event_id: contactEvent.id }))
        .then(afterAddComment)
        .finally(() => setLoading(false));
      setOpenComment(true);
    }
  };

  const onCloseCommentClick = () => setOpenComment(false);

  const renderSkeleton = () => <Skeleton rows={2} />;

  const renderCommentsSnapshot = () => (
    <CommentsSnapshot
      contactEvent={contactEvent}
      render={({ commentsCount }) => (
        <a onClick={onLoad} className="comments-reply-text">
          <span>{commentsCount}</span>
          <span className="icon is-small">
            <i className="fas fa-angle-down" aria-hidden="true" />
          </span>
        </a>
      )}
    />
  );

  const renderAvatar = useCallback(() => getCommentImageOrIcon(auth.user.attributes), [auth.user.attributes]);

  return (
    <div className="conversation-comments-wrapper">
      {contactEvent.attributes.comments_count > 0 && (
        <>
          {renderCommentsSnapshot()}
          {loading && renderSkeleton()}
          {!loading && openComment && commentsAry.length > 0 && (
            <Comments
              online={online}
              cursor={cursor}
              disabled={sending}
              reactions={reactions}
              comments={commentsAry}
              renderAvatar={renderAvatar}
              onReactionData={onReactionData}
              contactEventId={contactEvent.id}
              afterAddComment={afterAddComment}
              onCreateComment={onCreateComment}
              organizationId={auth.organization.id}
              afterRemoveComment={afterRemoveComment}
              afterUpdateComment={afterUpdateComment}
              totalCount={contactEvent.attributes.comments_count}
            />
          )}
        </>
      )}
      {contactEvent.attributes.comments_count === 0 && openComment && (
        <>
          <div className="comments-reply-wrapper">
            <a onClick={onCloseCommentClick} className="comments-reply-text">
              Close
            </a>
          </div>
          <Input
            online={online}
            disabled={sending}
            callback={onCreateComment}
            renderAvatar={renderAvatar}
            organizationId={auth.organization.id}
          />
        </>
      )}
    </div>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  openComment: PropTypes.bool.isRequired,
  setOpenComment: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired
};

export default Component;
