import PropTypes from "prop-types";
import { useCallback } from "react";
import { useDispatch } from "react-redux";

import updateStoreAssignables from "../../../actions/assignables/updateStoreAssignables";
import { addIdToObjArray, normalizeData, omitObjectKey, removeIdsFromObjArray } from "../../../lib/object";

const useHandleReactions = ({ setReactions, setComments }) => {
  const dispatch = useDispatch();

  const afterAddReaction = useCallback(
    (addedReaction, commentId) => {
      // NOTE: update reactions before comments
      setReactions((state) => ({ ...state, [addedReaction.id]: addedReaction }));
      setComments((state) => {
        // NOTE: we run this check mainly because of published data
        if (!state[commentId]) return state;

        const updatedComment = addIdToObjArray(parseInt(addedReaction.id, 10), "reaction_ids", state[commentId]);
        return { ...state, [commentId]: updatedComment };
      });
    },
    [setComments, setReactions]
  );

  const afterDeleteReaction = useCallback(
    (commentId, deletedReactionIds) => {
      setComments((state) => {
        // NOTE: we run this check mainly because of published data
        return state[commentId]
          ? {
              ...state,
              [commentId]: removeIdsFromObjArray(deletedReactionIds, "reaction_ids", state[commentId])
            }
          : state;
      });
      setReactions((state) => omitObjectKey(state, deletedReactionIds));
    },
    [setComments, setReactions]
  );

  const onReactionData = useCallback(
    (response, commentId) => {
      if (response?.member) dispatch(updateStoreAssignables({ members: response.member }));
      if (response?.reaction) {
        let addedReaction;
        const updatedReactions = {};
        const deletedReactionIds = [];

        Object.values(response.reaction).forEach((reaction) => {
          if (reaction.attributes.status === "deleted") {
            deletedReactionIds.push(parseInt(reaction.id, 10));
          } else if (reaction.attributes.status === "updated") {
            updatedReactions[reaction.id] = reaction;
          } else {
            addedReaction = reaction;
          }
        });

        if (deletedReactionIds.length) afterDeleteReaction(commentId, deletedReactionIds);
        if (Object.keys(updatedReactions).length) setReactions((state) => ({ ...state, ...updatedReactions }));
        if (addedReaction) afterAddReaction(addedReaction, commentId);
      }
    },
    [afterAddReaction, afterDeleteReaction, dispatch, setReactions]
  );

  const onReactionEvent = useCallback(
    ({ payload }) => {
      onReactionData(normalizeData(payload), payload.comment_id);
    },
    [onReactionData]
  );

  return { onReactionData, onReactionEvent };
};

useHandleReactions.propTypes = {
  setComments: PropTypes.func.isRequired,
  setReactions: PropTypes.func.isRequired
};

export default useHandleReactions;
