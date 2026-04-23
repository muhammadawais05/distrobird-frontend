import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field, FormSpy } from "react-final-form";
import { useRef, useCallback, useState, useEffect } from "react";

import MemberIcon from "./memberIcon";
import {
  COMMENT_CONFIG,
  bindTributeToEditor,
  getMembersCollection
} from "../../../../../../lib/resourceUtil/templates";
import { doNothing } from "../../../../../../lib/object";
import { getMembers } from "../../../../../../actions/members";
import FroalaInput from "../../../../../../components/inputs/froalaInput";
import EmojiIcon from "../../../../../../components/editor/icons/emojiIcon";
import FileSelection from "../../../../../../components/editor/icons/fileSelection";
import { FORM_WITH_VALUES, MAX_COMMENT_FILE_SIZE } from "../../../../../../config/form";

const Tribute = typeof window !== "undefined" ? require("tributejs") : null;

const inputName = "body";

const Component = ({ online, comment, onChange, callback, disabled, getMembers, renderAvatar, organizationId }) => {
  const editorRef = useRef();
  const insertContent = useRef();
  const finalForm = useRef(null);

  const initialFieldValues = useRef({ [inputName]: comment || "" });

  // NOTE: using this to track if a file is uploading. Disable submission when file is uploading.
  const [isValid, setIsValid] = useState(true);
  const [_isEditorInitialized, setIsEditorInitialized] = useState(false);

  const [tribute] = useState(() =>
    Tribute
      ? new Tribute({
          collection: getMembersCollection(getMembers, organizationId)
        })
      : null
  );

  const getPayload = useCallback(() => {
    const { body, files } = finalForm.current.getState().values;
    return { body, blob_ids: (files || []).map((file) => file.blob_id) };
  }, []);

  const resetInput = () => {
    editorRef.current.html.set("");
    finalForm.current.change("files", []);
  };

  const onSubmit = useRef(() => {
    const data = getPayload();
    if (isValid && (data.body?.trim() || data.blob_ids.length)) callback(data, resetInput);
  });

  const onInitialize = useCallback(
    (editor) => {
      bindTributeToEditor(tribute, editor, true, onSubmit, editorRef);
      setIsEditorInitialized(true);
    },
    [tribute]
  );

  const addEmoji = useCallback(
    (e) => {
      if (!disabled) insertContent.current(e.native);
    },
    [disabled]
  );

  // TODO: remove the @ when we style the mention span
  const onShowMemberMention = useCallback(() => {
    if (disabled) return;

    editorRef.current.selection.restore();
    tribute.showMenuForCollection(editorRef.current.el);
    editorRef.current.undo.saveStep();
  }, [tribute, disabled]);

  const setContentInsertMethod = useCallback((insertText) => {
    insertContent.current = insertText;
  }, []);

  useEffect(() => {
    if (editorRef.current) {
      if (disabled) {
        editorRef.current.edit.off();
      } else {
        editorRef.current.edit.on();
      }
    }
  }, [disabled]);

  const onFormChange = useCallback(() => onChange?.(getPayload(), isValid), [isValid, onChange, getPayload]);

  return (
    <div className="conversation-comments-input">
      {renderAvatar?.()}
      <section className="conversation-content-input for-comments">
        <Form
          onSubmit={doNothing}
          subscription={FORM_WITH_VALUES}
          initialValues={initialFieldValues.current}
          render={({ handleSubmit, values, form }) => {
            finalForm.current = form;
            return (
              <form onSubmit={handleSubmit} noValidate="">
                <div className="input-group">
                  <Field
                    type="text"
                    name={inputName}
                    config={COMMENT_CONFIG}
                    component={FroalaInput}
                    onInitialize={onInitialize}
                    placeholder="Type your comment..."
                    setInsertMethod={setContentInsertMethod}
                  />
                </div>
                {onChange && <FormSpy onChange={onFormChange} subscription={FORM_WITH_VALUES} />}
                <div
                  className="textarea-actions for-comments"
                  style={{ display: "contents" }} // todo remove after styling
                >
                  <MemberIcon onShowMemberMention={onShowMemberMention} />
                  <EmojiIcon callback={addEmoji} />
                  <FileSelection
                    online={online}
                    disabled={disabled}
                    change={form.change}
                    setIsValid={setIsValid}
                    newFiles={values.files || []}
                    maxSize={MAX_COMMENT_FILE_SIZE}
                  />
                </div>
              </form>
            );
          }}
        />
      </section>
    </div>
  );
};

Component.defaultProps = {
  comment: undefined,
  onChange: undefined,
  renderAvatar: undefined
};

Component.propTypes = {
  onChange: PropTypes.func,
  comment: PropTypes.string,
  renderAvatar: PropTypes.func,
  online: PropTypes.bool.isRequired,
  callback: PropTypes.func.isRequired,
  disabled: PropTypes.bool.isRequired,
  getMembers: PropTypes.func.isRequired,
  organizationId: PropTypes.string.isRequired
};

export default connect(null, { getMembers })(Component);
