import PropTypes from "prop-types";
import { useState, useRef, useCallback, useEffect } from "react";

import Icons from "../icons";
import EmailField from "./email";
import { getFilesSize } from "../config";
import { doNothing } from "../../../lib/object";
import { MAX_EMAIL_SIZE } from "../../../config/form";
import OnFormFieldChange from "../../onFormFieldChange";
import EditorFooterSkeleton from "../../skeletons/editor";

const Email = ({
  auth,
  form,
  online,
  disabled,
  newFiles,
  validate,
  editorType,
  dimensions,
  setIsValid,
  showSubject,
  onInitialize,
  existingFiles,
  fieldNamePrefix,
  fieldsComponent,
  templatesParams,
  footerComponent,
  onTemplateSelect,
  isEditorInitialized,
  mergeVariablesParams,
  onExistingFileRemove
}) => {
  const [textSize, setTextSize] = useState(() => 0);
  const [filesSize, setFilesSize] = useState(() => getFilesSize(existingFiles, newFiles));

  const insertContent = useRef(doNothing);
  const toggleFroalaToolbar = useRef(doNothing);

  const setContentInsertMethod = useCallback((func) => {
    insertContent.current = func;
  }, []);

  const setToggleToolbarMethod = useCallback((func) => {
    toggleFroalaToolbar.current = func;
  }, []);

  const isValid = editorType !== "email" || textSize + filesSize < MAX_EMAIL_SIZE;

  useEffect(() => setIsValid(isValid), [isValid, setIsValid]);
  useEffect(() => {
    setFilesSize(getFilesSize(existingFiles, newFiles));
  }, [existingFiles, newFiles]);

  const onChange = useCallback((str) => {
    const size = str ? new TextEncoder().encode(str).length : 0;
    setTextSize(size);
  }, []);

  const maxSize = editorType === "email" ? MAX_EMAIL_SIZE - filesSize - textSize : undefined;

  return (
    <>
      <EmailField
        auth={auth}
        isValid={isValid}
        disabled={disabled}
        validate={validate}
        dimensions={dimensions}
        showSubject={showSubject}
        onInitialize={onInitialize}
        fieldNamePrefix={fieldNamePrefix}
        fieldsComponent={fieldsComponent}
        setContentInsertMethod={setContentInsertMethod}
        setToggleToolbarMethod={setToggleToolbarMethod}
      />
      <OnFormFieldChange field={`${fieldNamePrefix}body`} onChange={onChange} />
      <div className="level textarea-actions">
        {isEditorInitialized ? (
          <>
            <Icons
              auth={auth}
              form={form}
              online={online}
              maxSize={maxSize}
              newFiles={newFiles}
              setIsValid={setIsValid}
              editorType={editorType}
              existingFiles={existingFiles}
              fieldNamePrefix={fieldNamePrefix}
              templatesParams={templatesParams}
              onTemplateSelect={onTemplateSelect}
              insertContent={insertContent.current}
              onExistingFileRemove={onExistingFileRemove}
              mergeVariablesParams={mergeVariablesParams}
              toggleFroalaToolbar={toggleFroalaToolbar.current}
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

Email.defaultProps = {
  disabled: false,
  validate: undefined,
  templatesParams: undefined,
  fieldsComponent: undefined,
  onTemplateSelect: undefined,
  onExistingFileRemove: doNothing
};

Email.propTypes = {
  disabled: PropTypes.bool,
  validate: PropTypes.func,
  fieldsComponent: PropTypes.func,
  onTemplateSelect: PropTypes.func,
  online: PropTypes.bool.isRequired,
  onExistingFileRemove: PropTypes.func,
  setIsValid: PropTypes.func.isRequired,
  showSubject: PropTypes.bool.isRequired,
  editorType: PropTypes.string.isRequired,
  onInitialize: PropTypes.func.isRequired,
  footerComponent: PropTypes.func.isRequired,
  fieldNamePrefix: PropTypes.string.isRequired,
  templatesParams: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  isEditorInitialized: PropTypes.bool.isRequired,
  newFiles: PropTypes.instanceOf(Array).isRequired,
  dimensions: PropTypes.instanceOf(Object).isRequired,
  existingFiles: PropTypes.instanceOf(Array).isRequired,
  mergeVariablesParams: PropTypes.instanceOf(Object).isRequired
};

export default Email;
