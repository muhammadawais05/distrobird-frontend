import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useCallback, useState, useEffect, useRef } from "react";

import Icons from "../icons";
import Counter from "./counter";
import { getFilesSize } from "../config";
import FroalaInput from "../../inputs/froalaInput";
import { MAX_MMS_SIZE } from "../../../config/form";
import EditorFooterSkeleton from "../../skeletons/editor";
import { doNothing, getPlainText } from "../../../lib/object";

const Sms = ({
  auth,
  form,
  online,
  validate,
  disabled,
  newFiles,
  onMinimize,
  dimensions,
  setIsValid,
  onInitialize,
  existingFiles,
  templatesParams,
  fieldNamePrefix,
  fieldsComponent,
  footerComponent,
  onTemplateSelect,
  isEditorInitialized,
  mergeVariablesParams,
  onExistingFileRemove
}) => {
  const [filesSize, setFilesSize] = useState(() => getFilesSize(existingFiles, newFiles));
  const [overTextLimit, setOverTextLimit] = useState(false);

  const insertContent = useRef(doNothing);

  const setContentInsertMethod = useCallback((func) => {
    insertContent.current = func;
  }, []);

  useEffect(() => {
    setIsValid(!overTextLimit || filesSize < MAX_MMS_SIZE);
  }, [filesSize, overTextLimit, setIsValid]);

  useEffect(() => {
    setFilesSize(getFilesSize(existingFiles, newFiles));
  }, [existingFiles, newFiles]);

  const maxSize = MAX_MMS_SIZE - filesSize;

  return (
    <>
      {fieldsComponent && (
        <div className="email-details-wrapper">
          <div className="email-details-group">{fieldsComponent()}</div>
        </div>
      )}
      <div className="input-group sms-input">
        <Field
          type="text"
          config={dimensions}
          disabled={disabled}
          component={FroalaInput}
          onInitialize={onInitialize}
          name={`${fieldNamePrefix}body`}
          placeholder="Type your message"
          setInsertMethod={setContentInsertMethod}
          validate={(val) => validate?.(getPlainText(val), "Message")}
        />

        <Counter overTextLimit={overTextLimit} fieldNamePrefix={fieldNamePrefix} setOverTextLimit={setOverTextLimit} />
      </div>
      <div className="level textarea-actions">
        {isEditorInitialized ? (
          <>
            <Icons
              auth={auth}
              form={form}
              online={online}
              editorType="sms"
              maxSize={maxSize}
              newFiles={newFiles}
              onMinimize={onMinimize}
              setIsValid={setIsValid}
              existingFiles={existingFiles}
              fieldNamePrefix={fieldNamePrefix}
              templatesParams={templatesParams}
              onTemplateSelect={onTemplateSelect}
              insertContent={insertContent.current}
              onExistingFileRemove={onExistingFileRemove}
              mergeVariablesParams={mergeVariablesParams}
            />
            {footerComponent(form)}
          </>
        ) : (
          <EditorFooterSkeleton />
        )}
      </div>
    </>
  );
};

Sms.defaultProps = {
  disabled: false,
  validate: undefined,
  onMinimize: undefined,
  fieldsComponent: undefined,
  templatesParams: undefined,
  onTemplateSelect: undefined,
  onExistingFileRemove: doNothing
};

Sms.propTypes = {
  disabled: PropTypes.bool,
  validate: PropTypes.func,
  onMinimize: PropTypes.func,
  fieldsComponent: PropTypes.func,
  onTemplateSelect: PropTypes.func,
  online: PropTypes.bool.isRequired,
  onExistingFileRemove: PropTypes.func,
  setIsValid: PropTypes.func.isRequired,
  onInitialize: PropTypes.func.isRequired,
  footerComponent: PropTypes.func.isRequired,
  fieldNamePrefix: PropTypes.string.isRequired,
  templatesParams: PropTypes.instanceOf(Object),
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  isEditorInitialized: PropTypes.bool.isRequired,
  newFiles: PropTypes.instanceOf(Array).isRequired,
  dimensions: PropTypes.instanceOf(Object).isRequired,
  existingFiles: PropTypes.instanceOf(Array).isRequired,
  mergeVariablesParams: PropTypes.instanceOf(Object).isRequired
};

export default Sms;
