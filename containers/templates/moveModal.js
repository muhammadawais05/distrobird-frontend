import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef } from "react";
import { Field, Form } from "react-final-form";

import { FORM_SUBSCRIPTION } from "../../config/form";
import { dispatchOtherReplay } from "../../lib/object";
import { moveTemplates } from "../../actions/templates";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import TemplateFoldersSearch from "../templateFolders/templateFoldersSearch";
import { useTemplatesDispatchContext } from "../../components/contexts/templates";

const TemplatesMoveModal = ({
  id,
  auth,
  online,
  onClose,
  openToastr,
  getCheckedIds,
  moveTemplates,
  afterMoveTemplates
}) => {
  const templatesDispatch = useTemplatesDispatchContext();

  const searchParams = useRef({});

  if (id) {
    searchParams.current.folder_id = id;
    searchParams.current.type = "for_like_name_and_not_folder";
  } else {
    searchParams.current.folder_id = undefined;
    searchParams.current.type = "for_like_name";
  }

  const onSubmit = (values) => {
    if (!online) return undefined;

    dispatchOtherReplay(onSubmit, values);

    const data = {
      ids: getCheckedIds(),
      template_folder_id: values.template_folder_id.value
    };

    return moveTemplates(data)
      .then((response) => {
        afterMoveTemplates(response);
        openToastr(
          generalNotification({
            resource: "templates",
            notificationText: "Templates moved successfully"
          })
        );
        templatesDispatch({
          type: "UPDATE",
          payload: response
        });
        onClose();
      })
      .catch();
  };

  const validate = (values) => {
    const errors = {};
    if (!values.template_folder_id) {
      errors.template_folder_id = "Choose a template folder";
    }
    return errors;
  };

  return (
    <section className="relay-modal-wrapper">
      <Form
        onSubmit={onSubmit}
        validate={validate}
        subscription={FORM_SUBSCRIPTION}
        render={({ submitting, handleSubmit, hasValidationErrors }) => {
          return (
            <form onSubmit={handleSubmit}>
              <div className="create-folder-modal relay-modal">
                <header className="relay-modal-header">
                  <div className="relay-modal-header-text">Move Templates</div>
                  <div className="close-button" onClick={onClose}></div>
                </header>
                <div className="relay-modal-body form-body no-scroll">
                  <div className="input-group">
                    <label className="input-label" htmlFor="folder-name">
                      <div className="label-text">Name</div>
                    </label>
                    <Field
                      usePortal
                      searchable
                      auth={auth}
                      cacheOptions
                      online={online}
                      id="folder-name"
                      className="select-option"
                      name="template_folder_id"
                      params={searchParams.current}
                      component={TemplateFoldersSearch}
                    />
                  </div>
                </div>
                <footer className="relay-modal-footer">
                  <button type="button" onClick={onClose} className="button is-outlined">
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className={`button ${submitting ? " is-loading-custom" : ""}`}
                    disabled={!online || hasValidationErrors || submitting}
                  >
                    Move Templates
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

TemplatesMoveModal.defaultProps = {
  id: undefined
};

TemplatesMoveModal.propTypes = {
  id: PropTypes.string,
  online: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  moveTemplates: PropTypes.func.isRequired,
  afterMoveTemplates: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { openToastr, moveTemplates })(TemplatesMoveModal);
