import dayjs from "dayjs";
import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useCallback, useEffect, useState } from "react";

import { updateContactEvents } from "../../../reducers/inbox/contactEventsReducer";
import updateStoreAssignables from "../../../actions/assignables/updateStoreAssignables";
import { combineResourceObjects, normalizeData, omitObjectKey } from "../../../lib/object";

const useHandleComments = ({ contactEvent, setReactions, setComments, setCursor, comments }) => {
  const dispatch = useDispatch();

  const [commentData, setCommentData] = useState();

  // TODO need to update conversation too???
  const onAddComment = useCallback(
    (res) => {
      if (res?.member) dispatch(updateStoreAssignables({ members: res.member }));
      // NOTE: reaction should be set before comments
      if (res?.reaction) setReactions((state) => ({ ...state, ...res.reaction }));
      if (res.comment) setComments((state) => ({ ...state, ...res.comment }));
      if (res?.meta !== undefined) setCursor(res.meta.cursor);
      if (res?.contact_event) {
        dispatch(
          updateContactEvents({
            contact_event: combineResourceObjects({ [contactEvent.id]: contactEvent }, res.contact_event)
          })
        );
      }
    },
    [contactEvent, dispatch, setComments, setCursor, setReactions]
  );

  // TODO need to update conversation too???
  const onRemoveComment = useCallback(
    (id, res) => {
      // NOTE: check if comment exists since this method is called on remove comment event too
      if (comments[id]) {
        setComments(omitObjectKey(comments, id));
        const reactionIds = comments[id].attributes.reaction_ids;
        if (reactionIds?.length) setReactions((state) => omitObjectKey(state, reactionIds));
      }

      dispatch(
        updateContactEvents({
          contact_event: combineResourceObjects({ [contactEvent.id]: contactEvent }, res.contact_event)
        })
      );
    },
    [comments, contactEvent, dispatch, setComments, setReactions]
  );

  const afterUpdateComment = useCallback(
    (id, res) => {
      if (res?.member) dispatch(updateStoreAssignables({ members: res.member }));

      // NOTE: check if comment exists and is more recent since this method is called by update comment event too
      setComments((state) => {
        const comment = state[id];
        if (comment && dayjs(res.comment[id].attributes.updated_at).isAfter(dayjs(comment.attributes.updated_at))) {
          return { ...state, ...combineResourceObjects({ [id]: comment }, { ...res.comment }) };
        }

        return state;
      });
    },
    [dispatch, setComments]
  );

  useEffect(() => {
    if (commentData) {
      const [data, action] = commentData;
      setCommentData();

      if (action === "add") {
        onAddComment(data);
      } else if (action === "delete") {
        onRemoveComment(data.id, data.response); // NOTE: 'update-comment', 'destroy-file'
      }
    }
  }, [commentData]); // NOTE: only commentData should be a dependency

  const onCommentEvent = useCallback(
    ({ action, payload }) => {
      const data = normalizeData(payload);
      if (action === "delete-comment") {
        onRemoveComment(payload.comment_id.toString(), data);
      } else if (action === "new-comment") {
        onAddComment(data);
      } else {
        afterUpdateComment(payload.comment_id, data); // NOTE: 'update-comment', 'destroy-file'
      }
    },
    [onAddComment, onRemoveComment, afterUpdateComment]
  );

  const afterAddComment = useCallback((response) => {
    setCommentData([response, "add"]);
  }, []);

  const afterRemoveComment = useCallback((id, response) => {
    setCommentData([{ id, response }, "delete"]);
  }, []);

  return { afterAddComment, afterUpdateComment, afterRemoveComment, onCommentEvent };
};

useHandleComments.propTypes = {
  setCursor: PropTypes.func.isRequired,
  setComments: PropTypes.func.isRequired,
  setReactions: PropTypes.func.isRequired,
  comments: PropTypes.instanceOf(Object).isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired
};

export default useHandleComments;
