import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field, Form } from "react-final-form";
import { useCallback, useEffect, useRef, useState } from "react";

import getPath from "../../config/url";
import Editor from "../../components/editor";
import { FORM_WITH_VALUES } from "../../config/form";
import { DIMENSIONS } from "../../lib/resourceUtil/templates";
import asyncValidate from "../../actions/utilities/asyncValidate";
import generalNotification from "../../lib/notifications/general";
import { showTemplateFolder } from "../../actions/templateFolders";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { createTemplate, updateTemplate } from "../../actions/templates";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";
import TemplateFoldersSearch from "../templateFolders/templateFoldersSearch";
import { useTemplatesDispatchContext } from "../../components/contexts/templates";
import { getPlainText, parse422Errors, dispatchOtherReplay } from "../../lib/object";
import updateOrganizationStat from "../../actions/reports/organizationStats/updateOrganizationStat";

const SEARCH_PARAMS = { type: "for_like_name" };

const TemplateForm = ({
  auth,
  title,
  online,
  templateId,
  openToastr,
  editorType,
  updateState,
  onCloseModal,
  asyncValidate,
  existingFiles,
  updateTemplate,
  createTemplate,
  footerComponent,
  templateFolderId,
  showTemplateFolder,
  onExistingFileRemove,
  updateOrganizationStat,
  initialValues: { body, ...restInitialValues }
}) => {
  const templatesDispatch = useTemplatesDispatchContext();

  const finalForm = useRef();

  const isEdit = useCallback(() => title === "Edit", [title]);
  const isDuplicate = useCallback(() => title === "Duplicate", [title]);

  const [error, setError] = useState(null);
  const [isValid, setIsValid] = useState(true);

  const [fetchedTemplateFolder, setFetchedTemplateFolder] = useState(false);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const fetchTemplateFolder = useCallback(() => {
    if (!online || !auth.organization?.id) return;

    if (!templateFolderId) {
      setFetchedTemplateFolder(true);
      return;
    }

    const url = getPath("showTemplateFolderPath", {
      id: templateFolderId,
      organization_id: auth.organization.id
    }).route;

    showTemplateFolder(url)
      .then((response) => {
        if (response.template_folder) {
          const item = Object.values(response.template_folder)[0];
          finalForm.current.change("template_folder_id", {
            value: item.id,
            label: item.attributes.name
          });
        }
        setFetchedTemplateFolder(true);
      })
      .catch((err) => err);
  }, [online, templateFolderId, showTemplateFolder, auth.organization?.id]);

  useEffect(() => {
    if (!fetchedTemplateFolder) fetchTemplateFolder();
  }, [fetchTemplateFolder, fetchedTemplateFolder]);

  // NOTE: Deps not needed here. This needs to run once on mount.
  // NOTE: Wait for the field to mount fully before setting the value so char counter can pick up change on body
  useEffect(() => {
    if (body) finalForm.current.change("body", body);
  }, []);

  const setIsAsyncValidatingNameState = useCallback(
    (validating) => {
      if (validating !== isAsyncValidatingName) {
        setIsAsyncValidatingName(validating);
      }
    },
    [isAsyncValidatingName]
  );

  const validateTemplateName = useCallback(
    (e, onAsyncValidation) => {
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

        const params = { name };
        if (isEdit()) params.id = templateId;

        asyncValidate(url, params).then((response) => {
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
    },
    [asyncValidate, auth.organization.id, isEdit, online, templateId]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(onSubmit, values);

      const data = {
        blob_ids: [],
        name: values.name,
        body: values.body,
        template_type: editorType,
        plain_body: getPlainText(values.body)
      };

      if (isEdit()) data.id = templateId;

      if (isDuplicate() && existingFiles) data.cloned_blob_ids = existingFiles.map((file) => file.blob_id);

      values?.files?.forEach((newFile) => {
        if (newFile.blob_id) data.blob_ids.push(newFile.blob_id);
      });

      if (values.template_folder_id) data.template_folder_id = values.template_folder_id.value;

      if (editorType === "email") {
        data.subject = values.subject;
        data.plain_subject = getPlainText(data.subject);
      }

      const templateAction = isEdit() ? updateTemplate : createTemplate;

      return templateAction(data)
        .then((response) => {
          if (!isEdit()) {
            templatesDispatch({
              type: "UPDATE",
              payload: response
            });
            if (!isEdit()) updateOrganizationStat(Object.values(response.organization_stat)[0].attributes);
          }
          updateState?.(response);
          openToastr(
            generalNotification({
              resource: "templates",
              notificationText: `Template ${isEdit() ? "updated" : "created"} successfully`
            })
          );
          onCloseModal();
        })
        .catch((err) => parse422Errors(err, setError));
    },
    [
      isEdit,
      online,
      editorType,
      templateId,
      openToastr,
      updateState,
      isDuplicate,
      onCloseModal,
      existingFiles,
      createTemplate,
      updateTemplate,
      templatesDispatch,
      updateOrganizationStat
    ]
  );

  const validate = useCallback((val, fieldName) => (val?.trim()?.length ? undefined : `${fieldName} is required`), []);

  return (
    <section className="relay-modal-wrapper">
      <Form
        onSubmit={onSubmit}
        subscription={FORM_WITH_VALUES}
        initialValues={restInitialValues}
        render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
          finalForm.current = form;

          return (
            <form onSubmit={handleSubmit} className="create-macro-modal relay-modal">
              <header className="relay-modal-header">
                <div className="relay-modal-header-text">{title} Template</div>
                <div className="close-button" onClick={onCloseModal} />
              </header>
              <div className="relay-modal-body conversation-content-wrapper">
                {error && <p className="error-toast">{error.detail}</p>}
                <section className="macro-details-form">
                  <div className="input-group">
                    <label className="input-label" htmlFor="macro-name">
                      <div className="label-text">Name</div>
                    </label>
                    <AsyncValidateTextInput
                      name="name"
                      id="template-name"
                      className="input-text"
                      placeholder="E.g Onboarding"
                      onBlur={validateTemplateName}
                      validate={(val) => validate(val, "Name")}
                      onChange={(e) => form.change("name", e.target.value)}
                      setAsyncValidatingState={setIsAsyncValidatingNameState}
                    />
                  </div>
                  <div className="input-group">
                    <label className="input-label" htmlFor="template-folder">
                      <div className="label-text">Select Template Folder</div>
                    </label>
                    <Field
                      clearable
                      searchable
                      auth={auth}
                      cacheOptions
                      online={online}
                      params={SEARCH_PARAMS}
                      className="select-option"
                      name="template_folder_id"
                      loading={!fetchedTemplateFolder}
                      component={TemplateFoldersSearch}
                    />
                  </div>
                </section>
                <section className={`conversation-content-input ${editorType === "sms" ? "" : "input-group"} `}>
                  <Editor
                    auth={auth}
                    form={form}
                    online={online}
                    validate={validate}
                    dimensions={DIMENSIONS}
                    editorType={editorType}
                    setIsValid={setIsValid}
                    newFiles={values?.files}
                    existingFiles={existingFiles}
                    footerComponent={footerComponent}
                    showSubject={editorType === "email"}
                    onExistingFileRemove={onExistingFileRemove}
                  />
                </section>
              </div>
              <footer className="relay-modal-footer">
                <button type="button" onClick={onCloseModal} className="button is-outlined">
                  Cancel
                </button>
                <div className="button-group">
                  <button
                    type="submit"
                    disabled={!online || !isValid || submitting || hasValidationErrors || isAsyncValidatingName}
                    className={`button is-link${submitting ? " is-loading-custom" : ""}`}
                  >
                    {title} Template
                  </button>
                </div>
              </footer>
            </form>
          );
        }}
      />
    </section>
  );
};

TemplateForm.defaultProps = {
  templateId: undefined,
  updateState: undefined,
  existingFiles: undefined,
  templateFolderId: undefined,
  onExistingFileRemove: undefined
};

TemplateForm.propTypes = {
  updateState: PropTypes.func,
  templateId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  templateFolderId: PropTypes.number,
  title: PropTypes.string.isRequired,
  onExistingFileRemove: PropTypes.func,
  openToastr: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  editorType: PropTypes.string.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  updateTemplate: PropTypes.func.isRequired,
  createTemplate: PropTypes.func.isRequired,
  existingFiles: PropTypes.instanceOf(Array),
  footerComponent: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  showTemplateFolder: PropTypes.func.isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  initialValues: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  asyncValidate,
  createTemplate,
  updateTemplate,
  showTemplateFolder,
  updateOrganizationStat
})(TemplateForm);
