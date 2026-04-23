import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field, Form } from "react-final-form";
import { useRef, useState, useCallback } from "react";

import getPath from "../../../config/url";
import { updateTag } from "../../../actions/tags";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import generalNotification from "../../../lib/notifications/general";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import { parse422Errors, dispatchOtherReplay } from "../../../lib/object";
import SelectInput from "../../../components/inputs/selectInput/selectInput";
import AsyncValidateTextInput from "../../../components/fields/asyncTextInput";
import { tagTypeOptions, tagTypeOptionsObject } from "../../../lib/resourceUtil/tags";

const TagEditModal = ({ tag, auth, online, updateTag, openToastr, onCloseModal, handleEditTag, asyncValidate }) => {
  const formInitialValues = useRef({
    name: tag.attributes.name,
    tag_type: tagTypeOptionsObject[tag.attributes.tag_type]
  });
  const [error, setError] = useState(null);

  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const setIsAsyncValidatingNameState = (validating) => {
    if (validating !== isAsyncValidatingName) {
      setIsAsyncValidatingName(validating);
    }
  };

  const validateTagName = useCallback(
    (e, onAsyncValidation) => {
      const name = e.target.value.trim();

      if (name) {
        if (name.toLowerCase() === tag.attributes.name.toLowerCase()) {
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
        const params = { id: tag.id, name, tag_type: tag.attributes.tag_type };

        const url = getPath("validateTagName", {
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
    },
    [tag.id, online, asyncValidate, tag.attributes.name, auth.organization.id, tag.attributes.tag_type]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(onSubmit, values);
      return updateTag({ id: tag.id, name: values.name })
        .then((response) => {
          if (response) {
            handleEditTag(response);
            onCloseModal();
            openToastr(
              generalNotification({
                resource: "TagEditModal",
                notificationText: "Tag updated successfully."
              })
            );
          }
        })
        .catch((err) => parse422Errors(err, setError));
    },
    [handleEditTag, onCloseModal, online, openToastr, tag.id, updateTag]
  );

  const validate = useCallback((values) => {
    const errors = {};

    if (!values.name) {
      errors.name = "Tag Name is required.";
    }

    return errors;
  }, []);

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      keepDirtyOnReinitialize
      subscription={FORM_SUBSCRIPTION}
      initialValues={formInitialValues.current}
      render={({ submitting, handleSubmit, form: { change }, hasValidationErrors }) => (
        <form onSubmit={handleSubmit}>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Edit Tag</div>
            <div role="presentation" onClick={onCloseModal} className="close-button" />
          </header>
          <div className="relay-modal-body form-body no-scroll">
            {error && <p className="error-toast">{error.detail}</p>}
            <div className="input-group">
              <label htmlFor="tag-name" role="presentation" className="input-label">
                <div className="label-text">Type</div>
              </label>
              <Field
                disabled
                name="tag_type"
                component={SelectInput}
                options={tagTypeOptions}
                className="select-option"
              />
            </div>
            <div className="input-group">
              <label htmlFor="tag-name" role="presentation" className="input-label">
                <div className="label-text">Name</div>
              </label>
              <AsyncValidateTextInput
                type="text"
                name="name"
                id="tag-name"
                className="input-text"
                onBlur={validateTagName}
                placeholder="E.g Marketing"
                onChange={(e) => change("name", e.target.value)}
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
              className={`button is-link ${submitting && "is-loading-custom"}`}
              disabled={!online || submitting || hasValidationErrors || isAsyncValidatingName}
            >
              Save
            </button>
          </footer>
        </form>
      )}
    />
  );
};

TagEditModal.propTypes = {
  online: PropTypes.bool.isRequired,
  updateTag: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  handleEditTag: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  tag: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { openToastr, updateTag, asyncValidate })(TagEditModal);
