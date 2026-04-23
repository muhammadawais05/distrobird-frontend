import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useCallback, useState } from "react";

import Sms from "./sms";
import Email from "./email";
import {
  bindTributeToEditor,
  getVariablesCollection,
  mergeVariablesDefaultParams
} from "../../lib/resourceUtil/templates";
import relayForms from "../css/relay-forms";
import { doNothing } from "../../lib/object";
import { getMergeVariables } from "../../actions/mergeVariables";

const Tribute = typeof window !== "undefined" ? require("tributejs") : null;

const Editor = ({
  form,
  auth,
  online,
  disabled,
  newFiles,
  validate,
  dimensions,
  editorType,
  setIsValid,
  onMinimize,
  showSubject,
  existingFiles,
  fieldNamePrefix,
  fieldsComponent,
  templatesParams,
  footerComponent,
  onTemplateSelect,
  getMergeVariables,
  onExistingFileRemove,
  mergeVariablesParams
}) => {
  const [variablesParams] = useState({ ...mergeVariablesDefaultParams, ...mergeVariablesParams });

  const [tribute] = useState(() =>
    Tribute
      ? new Tribute({ collection: getVariablesCollection(getMergeVariables, auth.organization, variablesParams) })
      : null
  );

  const [isEditorInitialized, setIsEditorInitialized] = useState(false);

  const onInitialize = useCallback(
    (editor) => {
      setIsEditorInitialized(true);
      bindTributeToEditor(tribute, editor, false);
    },
    [tribute]
  );

  return (
    <>
      {editorType === "sms" ? (
        <Sms
          auth={auth}
          form={form}
          online={online}
          disabled={disabled}
          newFiles={newFiles}
          validate={validate}
          onMinimize={onMinimize}
          setIsValid={setIsValid}
          dimensions={dimensions}
          onInitialize={onInitialize}
          existingFiles={existingFiles}
          fieldNamePrefix={fieldNamePrefix}
          fieldsComponent={fieldsComponent}
          templatesParams={templatesParams}
          footerComponent={footerComponent}
          onTemplateSelect={onTemplateSelect}
          mergeVariablesParams={variablesParams}
          isEditorInitialized={isEditorInitialized}
          onExistingFileRemove={onExistingFileRemove}
        />
      ) : (
        <Email
          auth={auth}
          form={form}
          online={online}
          disabled={disabled}
          newFiles={newFiles}
          validate={validate}
          editorType={editorType}
          dimensions={dimensions}
          setIsValid={setIsValid}
          showSubject={showSubject}
          onInitialize={onInitialize}
          existingFiles={existingFiles}
          fieldNamePrefix={fieldNamePrefix}
          fieldsComponent={fieldsComponent}
          templatesParams={templatesParams}
          footerComponent={footerComponent}
          onTemplateSelect={onTemplateSelect}
          mergeVariablesParams={variablesParams}
          isEditorInitialized={isEditorInitialized}
          onExistingFileRemove={onExistingFileRemove}
        />
      )}
      <style jsx>{relayForms}</style>
    </>
  );
};

Editor.defaultProps = {
  newFiles: [],
  disabled: false,
  existingFiles: [],
  showSubject: false,
  fieldNamePrefix: "",
  validate: undefined,
  onMinimize: undefined,
  fieldsComponent: undefined,
  templatesParams: undefined,
  footerComponent: doNothing,
  onTemplateSelect: undefined,
  mergeVariablesParams: undefined,
  onExistingFileRemove: undefined
};

Editor.propTypes = {
  disabled: PropTypes.bool,
  validate: PropTypes.func,
  onMinimize: PropTypes.func,
  showSubject: PropTypes.bool,
  fieldsComponent: PropTypes.func,
  footerComponent: PropTypes.func,
  onTemplateSelect: PropTypes.func,
  online: PropTypes.bool.isRequired,
  fieldNamePrefix: PropTypes.string,
  onExistingFileRemove: PropTypes.func,
  newFiles: PropTypes.instanceOf(Array),
  setIsValid: PropTypes.func.isRequired,
  editorType: PropTypes.string.isRequired,
  existingFiles: PropTypes.instanceOf(Array),
  getMergeVariables: PropTypes.func.isRequired,
  templatesParams: PropTypes.instanceOf(Object),
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  mergeVariablesParams: PropTypes.instanceOf(Object),
  dimensions: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getMergeVariables })(Editor);
