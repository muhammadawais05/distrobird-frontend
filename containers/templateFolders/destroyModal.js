import Router from "next/router";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef } from "react";
import { Form, Field } from "react-final-form";

import getPath from "../../config/url";
import { FORM_SUBSCRIPTION } from "../../config/form";
import { dispatchOtherReplay } from "../../lib/object";
import TemplateFoldersSearch from "./templateFoldersSearch";
import generalNotification from "../../lib/notifications/general";
import { destroyTemplateFolder } from "../../actions/templateFolders";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { useTemplatesDispatchContext } from "../../components/contexts/templates";

const TemplateFolderDestroyModal = ({
  auth,
  online,
  openToastr,
  onCloseModal,
  selectedFolder,
  destroyTemplateFolder
}) => {
  const templatesDispatch = useTemplatesDispatchContext();

  const searchParams = useRef({
    folder_id: selectedFolder.id,
    type: "for_like_name_and_not_folder"
  });

  const onSubmit = (values) => {
    if (!online) return undefined;

    dispatchOtherReplay(onSubmit, values);

    const data = { id: selectedFolder.id };
    if (values.new_template_folder_id?.value) data.new_template_folder_id = values.new_template_folder_id.value;

    return destroyTemplateFolder(data)
      .then(() => {
        templatesDispatch({ payload: selectedFolder.id, type: "REMOVE" });
        openToastr(
          generalNotification({
            resource: "template-folders",
            notificationText: "Template folder removed successfully"
          })
        );
        Router.push(
          getPath("templatesPath", {
            organization_id: auth.organization.attributes.slug
          }).as
        );
      })
      .catch((error) => error);
  };

  return (
    <section className="relay-modal-wrapper">
      <Form
        onSubmit={onSubmit}
        subscription={FORM_SUBSCRIPTION}
        render={({ handleSubmit, submitting }) => (
          <form onSubmit={handleSubmit}>
            <div className="create-group-modal relay-modal">
              <header className="relay-modal-header">
                <div className="relay-modal-header-text">Delete Template Folder</div>
                <div className="close-button" onClick={onCloseModal} />
              </header>
              <div className="relay-modal-body form-body no-scroll">
                <p className="relay-modal-info">
                  You are about to delete the <b>{selectedFolder ? selectedFolder.attributes.name : ""}</b> folder,
                  would you like to continue?
                </p>
                {selectedFolder && selectedFolder.attributes.templates_count ? (
                  <div className="input-group">
                    <label className="input-label" htmlFor="template-folder-select">
                      <div className="label-text">Select Folder</div>
                    </label>
                    <p className="input-info-text">
                      You can select a new folder for the templates you have in this current folder
                    </p>
                    <Field
                      usePortal
                      searchable
                      auth={auth}
                      cacheOptions
                      online={online}
                      className="select-option"
                      name="new_template_folder_id"
                      params={searchParams.current}
                      component={TemplateFoldersSearch}
                    />
                  </div>
                ) : (
                  ""
                )}
              </div>
              <footer className="relay-modal-footer">
                <button type="button" onClick={onCloseModal} className="button is-outlined">
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`button is-link${submitting ? " is-loading-custom" : ""}`}
                  disabled={!online || submitting}
                >
                  Delete
                </button>
              </footer>
            </div>
          </form>
        )}
      />
    </section>
  );
};

TemplateFolderDestroyModal.defaultProps = {
  selectedFolder: undefined
};

TemplateFolderDestroyModal.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  selectedFolder: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  destroyTemplateFolder: PropTypes.func.isRequired
};

export default connect(null, {
  openToastr,
  destroyTemplateFolder
})(TemplateFolderDestroyModal);
