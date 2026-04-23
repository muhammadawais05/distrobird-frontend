import PropTypes from "prop-types";
import { useCallback } from "react";

import EmojiIcon from "./emojiIcon";
import EditorTemplates from "./templates";
import FileSelection from "./fileSelection";
import EditorVariables from "./mergeVariables";
import FroalaFormatIcon from "./froalaFormatIcon";
import { getVariableTemplate } from "../../../lib/resourceUtil/templates";

const TemplateModalFooter = ({
  auth,
  form,
  online,
  maxSize,
  newFiles,
  onMinimize,
  editorType,
  setIsValid,
  insertContent,
  existingFiles,
  templatesParams,
  fieldNamePrefix,
  onTemplateSelect,
  toggleFroalaToolbar,
  onExistingFileRemove,
  mergeVariablesParams
}) => {
  const handleEmojiClick = useCallback((e) => insertContent(e.native), [insertContent]);

  const handleTemplateClick = useCallback(
    (selectedTemplate) =>
      onTemplateSelect ? onTemplateSelect(selectedTemplate) : insertContent(selectedTemplate.attributes.body),
    [insertContent, onTemplateSelect]
  );

  const handleVariablesClick = useCallback(
    (variable) =>
      insertContent(
        getVariableTemplate({
          id: variable.id,
          category: variable.attributes.category,
          data_key_name: variable.attributes.data_key_name
        })
      ),
    [insertContent]
  );

  return (
    <div className="level-left">
      {onMinimize && (
        <div data-tip="Minimize" onClick={onMinimize} className="level-item options-icon-wrapper qtip tip-top">
          <i className="far fa-window-minimize options-icon" />
        </div>
      )}
      <EditorTemplates
        auth={auth}
        online={online}
        editorType={editorType}
        callback={handleTemplateClick}
        templatesParams={templatesParams}
      />

      {editorType === "sms" && (
        <div className="level-item">
          <EmojiIcon callback={handleEmojiClick} />
        </div>
      )}
      {editorType !== "sms" && <FroalaFormatIcon toggleFroalaToolbar={toggleFroalaToolbar} />}

      {editorType !== "calls" && (
        <div className="level-item">
          <FileSelection
            online={online}
            maxSize={maxSize}
            newFiles={newFiles}
            change={form.change}
            setIsValid={setIsValid}
            existingFiles={existingFiles}
            fieldNamePrefix={fieldNamePrefix}
            onExistingFileRemove={onExistingFileRemove}
          />
        </div>
      )}

      <EditorVariables
        auth={auth}
        online={online}
        callback={handleVariablesClick}
        mergeVariablesParams={mergeVariablesParams}
      />
    </div>
  );
};

TemplateModalFooter.defaultProps = {
  maxSize: 0,
  onMinimize: undefined,
  templatesParams: undefined,
  onTemplateSelect: undefined,
  toggleFroalaToolbar: undefined,
  onExistingFileRemove: undefined
};

TemplateModalFooter.propTypes = {
  maxSize: PropTypes.number,
  onMinimize: PropTypes.func,
  onTemplateSelect: PropTypes.func,
  online: PropTypes.bool.isRequired,
  toggleFroalaToolbar: PropTypes.func,
  onExistingFileRemove: PropTypes.func,
  setIsValid: PropTypes.func.isRequired,
  editorType: PropTypes.string.isRequired,
  insertContent: PropTypes.func.isRequired,
  fieldNamePrefix: PropTypes.string.isRequired,
  templatesParams: PropTypes.instanceOf(Object),
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  newFiles: PropTypes.instanceOf(Array).isRequired,
  existingFiles: PropTypes.instanceOf(Array).isRequired,
  mergeVariablesParams: PropTypes.instanceOf(Object).isRequired
};

export default TemplateModalFooter;
