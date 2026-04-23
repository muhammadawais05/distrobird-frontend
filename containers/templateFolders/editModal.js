import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRef, useState } from "react";

import getPath from "../../config/url";
import { FORM_SUBSCRIPTION } from "../../config/form";
import asyncValidate from "../../actions/utilities/asyncValidate";
import generalNotification from "../../lib/notifications/general";
import { updateTemplateFolder } from "../../actions/templateFolders";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { dispatchOtherReplay, parse422Errors } from "../../lib/object";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";
import { useTemplatesDispatchContext } from "../../components/contexts/templates";

const TemplateFolderEditModal = ({
  auth,
  online,
  openToastr,
  updateState,
  onCloseModal,
  asyncValidate,
  selectedFolder,
  updateTemplateFolder
}) => {
  const templatesDispatch = useTemplatesDispatchContext();

  const initialValues = useRef({ name: selectedFolder.attributes.name });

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
      if (name.toLowerCase() === selectedFolder.attributes.name.toLowerCase()) {
        onAsyncValidation({ asyncValidating: false, asyncErrorMessage: "" });
        return;
      }
      if (!online) {
        onAsyncValidation({
          asyncValidating: true,
          asyncErrorMessage: "Can't validate name when offline"
        });
        return;
      }

      onAsyncValidation({ asyncValidating: true });
      const params = { name, id: selectedFolder.id };
      const url = getPath("validateTemplateFolderName", {
        organization_id: auth.organization.id
      }).as;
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
      onAsyncValidation({ asyncErrorMessage: "", asyncValidating: false });
    }
  };

  const onSubmit = (values) => {
    if (!online) return undefined;

    dispatchOtherReplay(onSubmit, values);
    const data = {
      name: values.name,
      id: selectedFolder.id
    };
    return updateTemplateFolder(data)
      .then((response) => {
        updateState({ template_folder: response.template_folder });
        templatesDispatch({ payload: response, type: "UPDATE" });
        openToastr(
          generalNotification({
            resource: "template-folders",
            notificationText: "Template folder updated successfully"
          })
        );
        onCloseModal();
      })
      .catch((err) => parse422Errors(err, setError));
  };

  const validate = (values) => {
    const errors = {};
    if (!values.name) {
      errors.name = "Name is required";
    }
    return errors;
  };

  return (
    <section className="relay-modal-wrapper">
      <Form
        onSubmit={onSubmit}
        validate={validate}
        subscription={FORM_SUBSCRIPTION}
        initialValues={initialValues.current}
        render={({ form, submitting, handleSubmit, hasValidationErrors }) => {
          return (
            <form onSubmit={handleSubmit}>
              <div className="create-folder-modal relay-modal">
                <header className="relay-modal-header">
                  <div className="relay-modal-header-text">Edit Folder</div>
                  <div className="close-button" onClick={onCloseModal} />
                </header>
                <div className="relay-modal-body form-body">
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
                </div>
                <footer className="relay-modal-footer">
                  <button type="button" onClick={onCloseModal} className="button is-outlined">
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={!online || submitting || hasValidationErrors || isAsyncValidatingName}
                    className={`button is-link${submitting ? " is-loading-custom" : ""}`}
                  >
                    Update Folder
                  </button>
                </footer>
              </div>
            </form>
          );
        }}
      />
    </section>
  );
};

TemplateFolderEditModal.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  updateState: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateTemplateFolder: PropTypes.func.isRequired,
  selectedFolder: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  asyncValidate,
  updateTemplateFolder
})(TemplateFolderEditModal);
