import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState } from "react";
import { Field } from "react-final-form";

import getPath from "../../../../../../../config/url";
import { createTemplate } from "../../../../../../../actions/templates";
import asyncValidate from "../../../../../../../actions/utilities/asyncValidate";
import { getPlainText, dispatchOtherReplay } from "../../../../../../../lib/object";
import AsyncValidateTextInput from "../../../../../../../components/fields/asyncTextInput";
import TemplateFoldersSearch from "../../../../../../templateFolders/templateFoldersSearch";

const SEARCH_PARAMS = { type: "for_like_name" };

const SaveTemplate = ({
  form,
  auth,
  field,
  online,
  validate,
  disabled,
  newFiles,
  fieldIndex,
  editorType,
  existingFiles,
  asyncValidate,
  createTemplate,
  onTemplateSelect
}) => {
  const [savingTemplate, setSavingTemplate] = useState(false);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const setIsAsyncValidatingNameState = (validating) => {
    if (validating !== isAsyncValidatingName) {
      setIsAsyncValidatingName(validating);
    }
  };

  const validateTemplateName = (e, onAsyncValidation) => {
    const name = e.target.value.trim();

    if (name) {
      if (!online) {
        onAsyncValidation({
          asyncValidating: true,
          asyncErrorMessage: "Can't validate name when offline"
        });
        return;
      }

      onAsyncValidation({ asyncValidating: true });

      const url = getPath("validateTemplateName", {
        organization_id: auth.organization.id
      }).as;

      asyncValidate(url, { name }).then((response) => {
        if (response.valid) {
          onAsyncValidation({ asyncValidating: false });
        } else {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Name has been taken"
          });
        }
      });
    } else {
      onAsyncValidation({
        asyncErrorMessage: "",
        asyncValidating: false
      });
    }
  };

  const saveTemplate = () => {
    if (!online || savingTemplate) return undefined;

    setSavingTemplate(true);
    dispatchOtherReplay(saveTemplate);

    const { name, body, subject, template_folder_id } = form.getState().values.templates[fieldIndex];

    const data = { name, template_type: editorType, body };
    if (template_folder_id) data.template_folder_id = data.template_folder_id.value;

    if (editorType === "email") data.subject = subject;
    else if (editorType === "sms") data.plain_body = getPlainText(body);

    if (existingFiles.length > 0) data.cloned_blob_ids = existingFiles.map((file) => file.blob_id);

    if (newFiles.length > 0) data.blob_ids = newFiles.map((file) => file.blob_id);

    // todo maybe show name validation error or move to a modal??
    return createTemplate(data)
      .then((res) => {
        setSavingTemplate(false);
        form.change(`${field}.name`, undefined);
        onTemplateSelect(Object.values(res.template)[0]);
      })
      .catch(() => setSavingTemplate(false));
  };

  return (
    <div className="input-section-toggle">
      <div className="input-group">
        <label className="input-label" htmlFor="macro-name">
          <div className="label-text">Template name</div>
        </label>
        <AsyncValidateTextInput
          name={`${field}.name`}
          className="input-text"
          placeholder="E.g Onboarding"
          onBlur={validateTemplateName}
          validate={(val) => validate(val, "Name")}
          setAsyncValidatingState={setIsAsyncValidatingNameState}
          onChange={(e) => form.change(`${field}.name`, e.target.value)}
        />
      </div>
      <div className="input-group">
        <label htmlFor="macro-folder" className="input-label">
          <div className="label-text">Select template folder</div>
        </label>
        <Field
          clearable
          searchable
          auth={auth}
          online={online}
          params={SEARCH_PARAMS}
          className="select-option"
          component={TemplateFoldersSearch}
          name={`${field}.template_folder_id`}
        />
      </div>
      <div className="input-btn-container">
        <button type="button" onClick={saveTemplate} className="button is-link" disabled={savingTemplate || disabled}>
          {savingTemplate ? "Saving Template..." : "Save Template"}
        </button>
      </div>
    </div>
  );
};

SaveTemplate.defaultProps = {
  existingFiles: []
};

SaveTemplate.propTypes = {
  online: PropTypes.bool.isRequired,
  field: PropTypes.string.isRequired,
  disabled: PropTypes.bool.isRequired,
  validate: PropTypes.func.isRequired,
  editorType: PropTypes.string.isRequired,
  fieldIndex: PropTypes.number.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  createTemplate: PropTypes.func.isRequired,
  existingFiles: PropTypes.instanceOf(Array),
  onTemplateSelect: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  newFiles: PropTypes.instanceOf(Array).isRequired
};

export default connect(null, { asyncValidate, createTemplate })(SaveTemplate);
