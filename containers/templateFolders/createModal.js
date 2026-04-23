import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState } from "react";
import { withRouter } from "next/router";
import { Field, Form } from "react-final-form";

import getPath from "../../config/url";
import { FORM_SUBSCRIPTION } from "../../config/form";
import TemplatesSearch from "../templates/templatesSearch";
import generalNotification from "../../lib/notifications/general";
import asyncValidate from "../../actions/utilities/asyncValidate";
import { createTemplateFolder } from "../../actions/templateFolders";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { parse422Errors, dispatchOtherReplay } from "../../lib/object";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";
import { useTemplatesDispatchContext } from "../../components/contexts/templates";

const TEMPLATE_SEARCH_PARAMS = { type: "for_like_name" };

const TemplateFolderCreateModal = ({
  auth,
  online,
  openToastr,
  afterCreate,
  toggleModal,
  asyncValidate,
  createTemplateFolder
}) => {
  const templatesDispatch = useTemplatesDispatchContext();

  const [error, setError] = useState(null);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const setIsAsyncValidatingNameState = (validating) => {
    if (validating !== isAsyncValidatingName) {
      setIsAsyncValidatingName(validating);
    }
  };

  const validateTemplateFolderName = (e, onAsyncValidation) => {
    const name = e.target.value.trim();

    if (name) {
      if (!online) {
        onAsyncValidation({
          asyncValidating: true,
          asyncErrorMessage: "Can't validate name when offline"
        });
        return;
      }

      onAsyncValidation({
        asyncValidating: true
      });
      const params = { name };
      const url = getPath("validateTemplateFolderName", {
        organization_id: auth.organization.id
      }).as;
      asyncValidate(url, params).then((response) => {
        if (response.valid) {
          onAsyncValidation({
            asyncValidating: false
          });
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

  const onSubmit = (values) => {
    if (!online) return undefined;

    dispatchOtherReplay(onSubmit, values);

    const data = { name: values.name };
    if (values.template_ids) {
      data.template_ids = [];
      values.template_ids.forEach((item) => {
        data.template_ids.push(item.value);
      });
    }

    return createTemplateFolder(data)
      .then((response) => {
        templatesDispatch({ payload: response, type: "ADD" });
        openToastr(
          generalNotification({
            resource: "template-folders",
            notificationText: "Template folder created successfully"
          })
        );
        afterCreate(response);
      })
      .catch((err) => parse422Errors(err, setError));
  };

  const validate = (values) => {
    const errors = {};

    if (!values.name) errors.name = "Name is required";

    return errors;
  };

  return (
    <>
      <section className="relay-modal-wrapper">
        <Form
          onSubmit={onSubmit}
          validate={validate}
          subscription={FORM_SUBSCRIPTION}
          render={({ form, submitting, handleSubmit, hasValidationErrors }) => {
            return (
              <form onSubmit={handleSubmit}>
                <div className="create-folder-modal relay-modal">
                  <header className="relay-modal-header">
                    <div className="relay-modal-header-text">Create Folder</div>
                    <div onClick={toggleModal} className="close-button"></div>
                  </header>
                  <div className="relay-modal-body form-body no-scroll">
                    {error && <p className="error-toast">{error.detail}</p>}
                    <div className="input-group">
                      <label className="input-label" htmlFor="folder-name">
                        <div className="label-text">Name</div>
                      </label>
                      <AsyncValidateTextInput
                        name="name"
                        id="folder-name"
                        className="input-text"
                        placeholder="E.g Onboarding"
                        onBlur={validateTemplateFolderName}
                        onChange={(e) => form.change("name", e.target.value)}
                        setAsyncValidatingState={setIsAsyncValidatingNameState}
                      />
                    </div>
                    <div className="input-group">
                      <label className="input-label" htmlFor="select-template">
                        <div className="label-text">Select templates to add to this folder (optional)</div>
                      </label>
                      <Field
                        multi
                        usePortal
                        searchable
                        auth={auth}
                        cacheOptions
                        online={online}
                        name="template_ids"
                        id="select-template"
                        className="select-option"
                        component={TemplatesSearch}
                        params={TEMPLATE_SEARCH_PARAMS}
                        placeholder="Template name (multi-select dropdown)"
                      />
                    </div>
                  </div>
                  <footer className="relay-modal-footer">
                    <button type="button" onClick={toggleModal} className="button is-outlined">
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={!online || submitting || hasValidationErrors || isAsyncValidatingName}
                      className={`button is-link${submitting ? " is-loading-custom" : ""}`}
                    >
                      Create Folder
                    </button>
                  </footer>
                </div>
              </form>
            );
          }}
        />
      </section>
    </>
  );
};

TemplateFolderCreateModal.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  afterCreate: PropTypes.func.isRequired,
  toggleModal: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  createTemplateFolder: PropTypes.func.isRequired
};

export default withRouter(
  connect(null, { openToastr, createTemplateFolder, asyncValidate })(TemplateFolderCreateModal)
);
