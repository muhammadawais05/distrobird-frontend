import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field, Form } from "react-final-form";
import { useRef, useState, useCallback } from "react";

import getPath from "../../../../../../config/url";
import { FORM_SUBSCRIPTION } from "../../../../../../config/form";
import TextArea from "../../../../../../components/inputs/textarea";
import generalNotification from "../../../../../../lib/notifications/general";
import asyncValidate from "../../../../../../actions/utilities/asyncValidate";
import createSequence from "../../../../../../actions/sequences/createSequence";
import updateSequence from "../../../../../../actions/sequences/updateSequence";
import { openToastr } from "../../../../../../reducers/toastrBox/toastrBoxReducer";
import { parse422Errors, dispatchOtherReplay } from "../../../../../../lib/object";
import AsyncValidateTextInput from "../../../../../../components/fields/asyncTextInput";

const Component = ({
  auth,
  online,
  nextStep,
  sequence,
  afterSave,
  openToastr,
  setSequence,
  onCloseModal,
  asyncValidate,
  createSequence,
  updateSequence
}) => {
  const initialValues = useRef({
    name: sequence?.attributes?.name,
    description: sequence?.attributes?.description
  });

  const [error, setError] = useState(null);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const validateSequenceName = useCallback(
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

        if (sequence && name.toLowerCase() === sequence.attributes.name.toLowerCase()) {
          onAsyncValidation({ asyncValidating: false });
          return;
        }

        onAsyncValidation({ asyncValidating: true });

        const params = { name };
        if (sequence) params.id = sequence.id;

        const url = getPath("validateSequenceName", {
          organization_id: auth.organization.id
        }).as;

        asyncValidate(url, params).then((response) => {
          if (response.valid) {
            onAsyncValidation({ asyncValidating: false });
          } else {
            onAsyncValidation({
              asyncValidating: true,
              asyncErrorMessage: "Name already exist!"
            });
          }
        });
      } else {
        onAsyncValidation({ asyncErrorMessage: "", asyncValidating: false });
      }
    },
    [asyncValidate, auth.organization.id, online, sequence]
  );

  const setIsAsyncValidatingNameState = useCallback(
    (validating) => {
      if (validating !== isAsyncValidatingName) setIsAsyncValidatingName(validating);
    },
    [isAsyncValidatingName]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online || !auth.organization?.id) return undefined;

      dispatchOtherReplay(onSubmit, values);

      const data = { ...values };
      if (sequence) data.id = sequence.id;

      return (sequence ? updateSequence : createSequence)(data)
        .then((res) => {
          openToastr(
            generalNotification({
              resource: "sequences",
              notificationText: sequence ? "Sequence details updated successfully" : "Sequence created successfully"
            })
          );
          afterSave(res, !!sequence);
          setSequence(Object.values(res.sequence)[0]);

          nextStep();
        })
        .catch((err) => parse422Errors(err, setError));
    },
    [
      online,
      nextStep,
      sequence,
      afterSave,
      openToastr,
      setSequence,
      updateSequence,
      createSequence,
      auth.organization?.id
    ]
  );

  const validate = useCallback((values) => {
    const errors = {};

    if (!values.name) errors.name = "Name is required";

    return errors;
  }, []);

  return (
    <Form
      validate={validate}
      onSubmit={onSubmit}
      subscription={FORM_SUBSCRIPTION}
      initialValues={initialValues.current}
      render={({ handleSubmit, submitting, form, hasValidationErrors }) => {
        return (
          <form onSubmit={handleSubmit}>
            <div className="relay-modal-body form-body">
              {error && <p className="error-toast">{error.detail}</p>}
              <div className="input-group">
                <label className="input-label" htmlFor="workflow-name">
                  <div className="label-text">Name</div>
                </label>
                <AsyncValidateTextInput
                  name="name"
                  className="input-text"
                  onBlur={validateSequenceName}
                  placeholder="Ex. Inbound signups discovery call"
                  onChange={(e) => form.change("name", e.target.value)}
                  setAsyncValidatingState={setIsAsyncValidatingNameState}
                />
              </div>

              <div className="input-group">
                <label className="input-label" htmlFor="workflow-name">
                  <div className="label-text">Description</div>
                </label>
                <Field name="description" component={TextArea} className="input-textarea" />
              </div>
            </div>

            <footer className="relay-modal-footer">
              <button type="button" disabled={submitting} onClick={onCloseModal} className="button is-outlined">
                Cancel
              </button>
              <button
                type="submit"
                className={`button is-link${submitting ? " is-loading-custom" : ""}`}
                disabled={submitting || isAsyncValidatingName || hasValidationErrors}
              >
                Continue
              </button>
            </footer>
          </form>
        );
      }}
    />
  );
};

Component.defaultProps = {
  sequence: undefined
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  nextStep: PropTypes.func.isRequired,
  afterSave: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  setSequence: PropTypes.func.isRequired,
  sequence: PropTypes.instanceOf(Object),
  onCloseModal: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  updateSequence: PropTypes.func.isRequired,
  createSequence: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  asyncValidate,
  createSequence,
  updateSequence
})(Component);
