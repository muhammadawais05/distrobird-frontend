import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field, Form } from "react-final-form";

import TagsSearch from "./tagsSearch";
import { createTag } from "../../actions/tags";
import { FORM_SUBSCRIPTION } from "../../config/form";
import { dispatchOtherReplay } from "../../lib/object";
import { createTemplateTag } from "../../actions/templateTags";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";

const TAG_SEARCH_PARAMS = { tag_type: "template", type: "for_like_name" };

const CreateTemplateTagModal = ({
  auth,
  online,
  onClose,
  createTag,
  openToastr,
  updateState,
  getCheckedIds,
  createTemplateTag
}) => {
  const handleTagCreate = (data) => {
    dispatchOtherReplay(handleTagCreate, data);

    const result = data.values[data.values.length - 1];
    createTag({ name: result.label, tag_type: "template" }).then((response) => {
      const tagIds = [];
      const obj = Object.values(response.tag)[0];
      data.values.forEach((elem) => {
        if (elem.__isNew__) {
          tagIds.push({ label: obj.attributes.name, value: obj.id });
        } else {
          tagIds.push({ ...elem });
        }
      });
      data.change("tag_ids", tagIds);
    });
  };

  const handleTagChange = (values, actionMeta, change) => {
    if (actionMeta.action === "select-option" || actionMeta.action === "remove-value") {
      change("tag_ids", values);
    } else if (actionMeta.action === "create-option") {
      if (!online) return;

      handleTagCreate({ values, change });
    } else if (actionMeta.action === "clear") {
      change("group", null);
    }
  };

  const onSubmit = (values) => {
    if (!online) return undefined;

    dispatchOtherReplay(onSubmit, values);
    const data = { template_ids: getCheckedIds(), tag_ids: [] };
    values.tag_ids?.forEach((tag) => data.tag_ids.push(tag.value));

    return createTemplateTag(data)
      .then((response) => {
        updateState(response);
        openToastr(
          generalNotification({
            resource: "templates",
            notificationText: "Templates updated successfully"
          })
        );
        onClose();
      })
      .catch((error) => error);
  };

  const validate = (values) => {
    const errors = {};
    if (!values.tag_ids) {
      errors.tag_ids = "Choose tag(s) you want to add";
    }
    return errors;
  };

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      subscription={FORM_SUBSCRIPTION}
      render={({ form, submitting, handleSubmit, hasValidationErrors }) => {
        return (
          <form onSubmit={handleSubmit}>
            <header className="relay-modal-header">
              <div className="relay-modal-header-text">Add Tag</div>
              <div className="close-button" onClick={onClose}></div>
            </header>
            <div className="relay-modal-body form-body no-scroll">
              <div className="input-group">
                <label className="input-label" htmlFor="tag-name">
                  <div className="label-text">Name</div>
                </label>
                <Field
                  multi
                  searchable
                  auth={auth}
                  cacheOptions
                  id="tag-name"
                  name="tag_ids"
                  online={online}
                  placeholder="Tag name"
                  component={TagsSearch}
                  params={TAG_SEARCH_PARAMS}
                  onChange={(value, actionMeta) => handleTagChange(value, actionMeta, form.change)}
                />
              </div>
            </div>
            <footer className="relay-modal-footer">
              <button type="button" onClick={onClose} className="button is-outlined">
                Cancel
              </button>
              <button
                type="submit"
                className={`button is-link${submitting ? " is-loading-custom" : ""}`}
                disabled={!online || hasValidationErrors || submitting}
              >
                Add Tags
              </button>
            </footer>
          </form>
        );
      }}
    />
  );
};

CreateTemplateTagModal.propTypes = {
  online: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  createTag: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  updateState: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  createTemplateTag: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  createTag,
  openToastr,
  createTemplateTag
})(CreateTemplateTagModal);
