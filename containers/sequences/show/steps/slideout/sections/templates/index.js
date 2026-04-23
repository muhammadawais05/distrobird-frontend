import PropTypes from "prop-types";
import { useState, useCallback, useEffect } from "react";

import Variant from "./variant";
import SaveTemplate from "./saveTemplate";
import LinkedTemplate from "./linkedTemplate";
import Editor from "../../../../../../../components/editor";
import { dispatchOtherReplay } from "../../../../../../../lib/object";
import { CAMPAIGN_TEMPLATE_DIMENSIONS } from "../../../../../../../lib/resourceUtil/templates";

const CampaignTemplate = ({
  form,
  auth,
  field,
  online,
  errors,
  remove,
  template,
  campaign,
  newFiles,
  fieldIndex,
  editorType,
  destroyFile,
  resourceKey,
  allEditorsValid,
  updateStepsData,
  campaignTemplate,
  setAllEditorsValid,
  templatesLabelContent
}) => {
  const [isEditorValid, setIsEditorValid] = useState(true);
  const [saveAsTemplate, setSaveAsTemplate] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState(template);

  const setEditorValidity = useCallback((val) => setIsEditorValid(val), []);

  useEffect(() => {
    if (isEditorValid !== allEditorsValid[fieldIndex]) {
      const newAry = [...allEditorsValid];
      newAry[fieldIndex] = isEditorValid;
      setAllEditorsValid(newAry);
    }
  }, [allEditorsValid, fieldIndex, isEditorValid, setAllEditorsValid]);

  const onTemplateSelect = useCallback(
    (newTemplate) => {
      setSaveAsTemplate(false);
      setSelectedTemplate(newTemplate);
      form.change(`${field}.files`, []);
      form.change(`${field}.body`, undefined);
      form.change(`${field}.template_id`, newTemplate.id);
      if (newTemplate.attributes.template_type === "email")
        form.change(`${field}.subject`, newTemplate.attributes.subject);
    },
    [field, form]
  );

  // NOTE: Deps not needed here. This needs to run once on mount.
  // NOTE: Wait for the field to mount fully before setting the value so char counter can pick up change
  useEffect(() => {
    if (campaignTemplate && !template) form.change(`${field}.body`, campaignTemplate.attributes.body);
  }, []);

  const footerComponent = useCallback(
    () => (
      <div className="level-right">
        <a onClick={() => setSaveAsTemplate(!saveAsTemplate)}>{saveAsTemplate ? "Cancel" : "Save as Template"}</a>
      </div>
    ),
    [saveAsTemplate]
  );

  const validate = useCallback((val, fieldName) => (val?.trim()?.length ? undefined : `${fieldName} is required`), []);

  const onExistingFileRemove = useCallback(
    (attachmentId) => {
      if (!online) return undefined;

      dispatchOtherReplay(onExistingFileRemove, attachmentId);

      return destroyFile(attachmentId)
        .then(() => {
          const newCampaignTemplate = {
            ...campaignTemplate,
            attributes: { ...campaignTemplate.attributes }
          };
          newCampaignTemplate.attributes.files_data = campaignTemplate.attributes.files_data.filter(
            (item) => item.id !== attachmentId
          );
          updateStepsData({
            campaign_template: { [campaignTemplate.id]: newCampaignTemplate }
          });
        })
        .catch();
    },
    [campaignTemplate, destroyFile, online, updateStepsData]
  );

  return (
    <div className="input-group">
      <label className="input-label">
        {templatesLabelContent}
        <Variant
          online={online}
          remove={remove}
          campaign={campaign}
          fieldIndex={fieldIndex}
          resourceKey={resourceKey}
          allEditorsValid={allEditorsValid}
          updateStepsData={updateStepsData}
          campaignTemplate={campaignTemplate}
          setAllEditorsValid={setAllEditorsValid}
        />
      </label>
      <div className="input-sub-group">
        {selectedTemplate ? (
          <LinkedTemplate
            form={form}
            field={field}
            editorType={editorType}
            selectedTemplate={selectedTemplate}
            setSelectedTemplate={setSelectedTemplate}
          />
        ) : (
          <>
            <div className="input-sub-group-child">
              <div className="conversation-content-input">
                <Editor
                  auth={auth}
                  form={form}
                  online={online}
                  newFiles={newFiles}
                  validate={validate}
                  editorType={editorType}
                  fieldNamePrefix={`${field}.`}
                  setIsValid={setEditorValidity}
                  footerComponent={footerComponent}
                  onTemplateSelect={onTemplateSelect}
                  showSubject={editorType === "email"}
                  dimensions={CAMPAIGN_TEMPLATE_DIMENSIONS}
                  existingFiles={campaignTemplate?.attributes?.files_data}
                  onExistingFileRemove={destroyFile ? onExistingFileRemove : undefined}
                />
              </div>
            </div>
            {saveAsTemplate && (
              <SaveTemplate
                auth={auth}
                form={form}
                field={field}
                online={online}
                validate={validate}
                newFiles={newFiles}
                editorType={editorType}
                fieldIndex={fieldIndex}
                onTemplateSelect={onTemplateSelect}
                disabled={
                  !isEditorValid || !!errors.templates?.[fieldIndex]?.name || !!errors.templates?.[fieldIndex]?.body
                }
                existingFiles={campaignTemplate?.attributes?.files_data}
              />
            )}
          </>
        )}
      </div>
    </div>
  );
};

CampaignTemplate.defaultProps = {
  newFiles: [],
  template: undefined,
  destroyFile: undefined,
  campaignTemplate: undefined
};

CampaignTemplate.propTypes = {
  destroyFile: PropTypes.func,
  online: PropTypes.bool.isRequired,
  remove: PropTypes.func.isRequired,
  field: PropTypes.string.isRequired,
  newFiles: PropTypes.instanceOf(Array),
  template: PropTypes.instanceOf(Object),
  fieldIndex: PropTypes.number.isRequired,
  editorType: PropTypes.string.isRequired,
  resourceKey: PropTypes.string.isRequired,
  updateStepsData: PropTypes.func.isRequired,
  setAllEditorsValid: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  campaignTemplate: PropTypes.instanceOf(Object),
  errors: PropTypes.instanceOf(Object).isRequired,
  campaign: PropTypes.instanceOf(Object).isRequired,
  allEditorsValid: PropTypes.instanceOf(Array).isRequired,
  templatesLabelContent: PropTypes.instanceOf(Object).isRequired
};

export default CampaignTemplate;
