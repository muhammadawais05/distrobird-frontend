import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useState, useCallback } from "react";

import Input from "./mentions/input";
import updateComment from "../../../../../actions/comments/updateComment";

const Edit = ({ online, comment, setShowEdit, organizationId, afterUpdateComment }) => {
  const dispatch = useDispatch();

  const { body } = comment.attributes;

  const [saving, setSaving] = useState(false);
  const [isValid, setIsValid] = useState(true);
  const [payload, setPayload] = useState({ blob_ids: [], body });

  const cannotSubmit = saving || !online || !isValid || !(payload.body?.trim() || payload.blob_ids.length);

  const onCancel = useCallback(() => {
    setShowEdit(false);
    setPayload(undefined);
  }, [setShowEdit]);

  const onChange = useCallback((data, valid) => {
    setPayload(data);
    setIsValid(valid);
  }, []);

  const onEditComment = useCallback(() => {
    if (cannotSubmit) return;

    // NOTE: When user is in edit mode, presses enter but hasn't actually typed in anything. Just swap back.
    if (body === payload.body && !payload.blob_ids.length) {
      onCancel();
      return;
    }

    setSaving(true);
    dispatch(updateComment({ ...payload, id: comment.id }))
      .then((res) => {
        afterUpdateComment(comment.id, res);
        onCancel();
      })
      .finally(() => setSaving(false));
  }, [body, payload, onCancel, comment.id, cannotSubmit, dispatch, afterUpdateComment]);

  return (
    <>
      <Input
        comment={body}
        online={online}
        disabled={saving}
        onChange={onChange}
        callback={onEditComment}
        organizationId={organizationId}
      />
      <p className="comment-date-time">
        <a onClick={onEditComment} className={`${cannotSubmit ? "disabled" : ""}`}>
          Save
        </a>
        {" • "}
        <a className="comments-reply-text" onClick={onCancel}>
          Cancel
        </a>
      </p>
    </>
  );
};

Edit.propTypes = {
  online: PropTypes.bool.isRequired,
  setShowEdit: PropTypes.func.isRequired,
  organizationId: PropTypes.string.isRequired,
  afterUpdateComment: PropTypes.func.isRequired,
  comment: PropTypes.instanceOf(Object).isRequired
};

export default Edit;
