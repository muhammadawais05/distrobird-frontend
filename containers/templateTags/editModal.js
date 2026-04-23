import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field, Form } from "react-final-form";
import { useCallback, useEffect, useRef, useState } from "react";

import TagsSearch from "./tagsSearch";
import getPath from "../../config/url";
import { createTag } from "../../actions/tags";
import { FORM_SUBSCRIPTION } from "../../config/form";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { dispatchOtherReplay, stringifyUrlAndParams } from "../../lib/object";
import { createTemplateTag, getTemplateTags } from "../../actions/templateTags";

const TAG_SEARCH_PARAMS = { tag_type: "template", type: "for_like_name" };

const EditTemplateTagsModal = ({
  auth,
  online,
  onClose,
  template,
  createTag,
  openToastr,
  updateState,
  getTemplateTags,
  createTemplateTag
}) => {
  const finalForm = useRef();
  const [fetchedTemplateTag, setFetchTemplateTag] = useState(false);

  const fetchTemplateTags = useCallback(() => {
    if (!online) return;

    const url = getPath("templateTagsPath", {
      organization_id: auth.organization.id
    }).as;

    const templateTagsUrl = stringifyUrlAndParams(url, {
      template_id: template.id
    });

    getTemplateTags(templateTagsUrl)
      .then((response) => {
        const tagIds = Object.values(response.tag).map((item) => ({
          value: item.id,
          label: item.attributes.name
        }));
        finalForm.current.change("tag_ids", tagIds);
        setFetchTemplateTag(true);
      })
      .catch((error) => error);
  }, [getTemplateTags, auth.organization.id, online, template.id]);

  useEffect(() => {
    if (!online) return;

    if (!fetchedTemplateTag) fetchTemplateTags();
  }, [online, fetchedTemplateTag, fetchTemplateTags]);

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

    const data = {
      tag_ids: [],
      template_ids: [template.id],
      type: "for_template_tags_update"
    };
    values.tag_ids?.forEach((tag) => data.tag_ids.push(tag.value));

    return createTemplateTag(data)
      .then((response) => {
        updateState(response);
        openToastr(
          generalNotification({
            resource: "templates",
            notificationText: "Template updated successfully"
          })
        );
        onClose();
      })
      .catch((error) => error);
  };

  const validate = (values) => {
    const errors = {};

    if (template.attributes.template_tags_count === 0 && !values.tag_ids) {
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
        finalForm.current = form;
        return (
          <form onSubmit={handleSubmit}>
            <header className="relay-modal-header">
              <div className="relay-modal-header-text">Edit Template Tags</div>
              <div className="close-button" onClick={onClose} />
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
                Save Template Tags
              </button>
            </footer>
          </form>
        );
      }}
    />
  );
};

EditTemplateTagsModal.propTypes = {
  online: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  createTag: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  updateState: PropTypes.func.isRequired,
  getTemplateTags: PropTypes.func.isRequired,
  createTemplateTag: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  template: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  createTag,
  openToastr,
  getTemplateTags,
  createTemplateTag
})(EditTemplateTagsModal);
