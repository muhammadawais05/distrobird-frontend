import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field, Form } from "react-final-form";
import { useRef, useState, useCallback } from "react";

import getPath from "../../../config/url";
import { createTag } from "../../../actions/tags";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import generalNotification from "../../../lib/notifications/general";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import SelectInput from "../../../components/inputs/selectInput/selectInput";
import AsyncValidateTextInput from "../../../components/fields/asyncTextInput";
import { tagTypeOptions, tagTypeOptionsObject } from "../../../lib/resourceUtil/tags";
import { parse422Errors, stripValueObject, dispatchOtherReplay } from "../../../lib/object";

const TagCreateModal = ({
  auth,
  online,
  createTag,
  openToastr,
  onCloseModal,
  asyncValidate,
  currentTagType,
  handleCreateTag
}) => {
  const [error, setError] = useState(null);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const initialValues = useRef({
    tag_type: tagTypeOptionsObject[currentTagType]
  });

  const setIsAsyncValidatingNameState = useCallback(
    (validating) => {
      if (validating !== isAsyncValidatingName) {
        setIsAsyncValidatingName(validating);
      }
    },
    [isAsyncValidatingName]
  );

  const validateTagName = useCallback(
    (e, onAsyncValidation, form) => {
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
        const params = {
          name,
          tag_type: form.getState().values.tag_type.value
        };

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
    [asyncValidate, auth.organization.id, online]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      const data = stripValueObject(values);
      dispatchOtherReplay(onSubmit, values);
      return createTag(data)
        .then((response) => {
          handleCreateTag(response);
          onCloseModal();
          openToastr(
            generalNotification({
              resource: "TagCreateModal",
              notificationText: "Tag created successfully."
            })
          );
        })
        .catch((err) => parse422Errors(err, setError));
    },
    [createTag, handleCreateTag, onCloseModal, online, openToastr]
  );

  const validate = useCallback((values) => {
    const errors = {};

    if (!values.name) {
      errors.name = "Tag name is required.";
    }

    return errors;
  }, []);

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      subscription={FORM_SUBSCRIPTION}
      initialValues={initialValues.current}
      render={({ form, submitting, handleSubmit, hasValidationErrors }) => {
        return (
          <form onSubmit={handleSubmit}>
            <header className="relay-modal-header">
              <div className="relay-modal-header-text">Create Tag</div>
              <div role="presentation" onClick={onCloseModal} className="close-button" />
            </header>
            {error && <p className="error-toast">{error.detail}</p>}
            <div className="relay-modal-body form-body no-scroll">
              <div className="input-group">
                <label className="input-label" htmlFor="tag-name">
                  <div className="label-text">Type</div>
                </label>
                <Field
                  usePortal
                  name="tag_type"
                  component={SelectInput}
                  options={tagTypeOptions}
                  className="select-option"
                />
              </div>
              <div className="input-group">
                <label className="input-label" htmlFor="tag-name">
                  <div className="label-text">Name</div>
                </label>
                <AsyncValidateTextInput
                  name="name"
                  type="text"
                  id="tag-name"
                  className="input-text"
                  placeholder="E.g Marketing"
                  onBlur={(e, onAsyncValidation) => validateTagName(e, onAsyncValidation, form)}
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
                className={`button is-link ${submitting && "is-loading-custom"}`}
                disabled={!online || submitting || hasValidationErrors || isAsyncValidatingName}
              >
                Save
              </button>
            </footer>
          </form>
        );
      }}
    />
  );
};

TagCreateModal.propTypes = {
  online: PropTypes.bool.isRequired,
  createTag: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  handleCreateTag: PropTypes.func.isRequired,
  currentTagType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { openToastr, createTag, asyncValidate })(TagCreateModal);
