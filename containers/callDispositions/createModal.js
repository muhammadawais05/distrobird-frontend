import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field, Form } from "react-final-form";
import { useRef, useState, useCallback } from "react";

import getPath from "../../config/url";
import Image from "../../components/image";
import { OUTCOME_TYPES } from "../../config/call";
import { FORM_WITH_VALUES } from "../../config/form";
import RadioInput from "../../components/inputs/radioInput";
import asyncValidate from "../../actions/utilities/asyncValidate";
import generalNotification from "../../lib/notifications/general";
import tooltipIconImage from "../../public/images/tooltip-icon.svg";
import { createCallDisposition } from "../../actions/callDispositions";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { parse422Errors, dispatchOtherReplay } from "../../lib/object";
import SelectInput from "../../components/inputs/selectInput/selectInput";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";

const CallDispositionCreateModal = ({
  auth,
  online,
  openToastr,
  onCloseModal,
  asyncValidate,
  createCallDisposition,
  handleCreateCallDisposition
}) => {
  const formInitialValues = useRef({
    mode: "connected",
    outcome_type: OUTCOME_TYPES[0]
  });
  const [error, setError] = useState(null);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const setIsAsyncValidatingNameState = useCallback(
    (validating) => {
      if (validating !== isAsyncValidatingName) {
        setIsAsyncValidatingName(validating);
      }
    },
    [isAsyncValidatingName]
  );

  const validateCallDispositionName = useCallback(
    (e, onAsyncValidation) => {
      const disposition = e.target.value.trim();

      if (disposition) {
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
        const params = { disposition };
        const url = getPath("validateCallDispositionName", {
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
    },
    [online, asyncValidate, auth.organization.id]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(onSubmit, values);
      const data = {
        disposition: values.disposition,
        connected: values.mode === "connected",
        outcome_type: values.mode === "connected" ? values.outcome_type.value : ""
      };

      return createCallDisposition(data)
        .then((response) => {
          handleCreateCallDisposition(response);
          onCloseModal();
          openToastr(
            generalNotification({
              resource: "CallDispositionCreateModal",
              notificationText: "Call disposition created successfully."
            })
          );
        })
        .catch((err) => parse422Errors(err, setError));
    },
    [online, openToastr, onCloseModal, createCallDisposition, handleCreateCallDisposition]
  );

  const validate = useCallback((values) => {
    const errors = {};

    if (!values.disposition) {
      errors.name = "Name is required.";
    }

    if (!values.mode) {
      errors.mode = "Connected is required.";
    }

    return errors;
  }, []);

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      subscription={FORM_WITH_VALUES}
      initialValues={formInitialValues.current}
      render={({ values, submitting, handleSubmit, form: { change }, hasValidationErrors }) => (
        <form onSubmit={handleSubmit}>
          <section className="relay-modal-wrapper">
            <div className="call-forwarding-modal relay-modal">
              <header className="relay-modal-header">
                <div className="relay-modal-header-text">Add Disposition</div>
                <div role="presentation" onClick={onCloseModal} className="close-button" />
              </header>
              <div className="relay-modal-body form-body no-scroll">
                {error && <p className="error-toast">{error.detail}</p>}
                <div className="input-group">
                  <label className="input-label" htmlFor="call-conntection-status">
                    <div className="label-text">Connection Status</div>
                    <div data-tip="Connection Status" className="tooltip-group qtip tip-right">
                      <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                      <div className="tooltip" />
                    </div>
                  </label>
                  <div className="radio-button-group y-axis">
                    <div className="radio-button-wrapper">
                      <Field
                        name="mode"
                        type="radio"
                        value="connected"
                        label="Connected"
                        component={RadioInput}
                        className="radio-button"
                        labelClassName="radio-button-label"
                      />
                    </div>
                    <div className="radio-button-wrapper">
                      <Field
                        name="mode"
                        type="radio"
                        label="Not connected"
                        value="not-connected"
                        component={RadioInput}
                        className="radio-button"
                        labelClassName="radio-button-label"
                      />
                    </div>
                  </div>
                </div>
                {values.mode === "connected" && (
                  <div className="input-group">
                    <label className="input-label" htmlFor="outcome-type">
                      <div className="label-text">Outcome Type</div>
                      <div data-tip="Outcome Type" className="tooltip-group qtip tip-right">
                        <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                        <div className="tooltip" />
                      </div>
                    </label>
                    <Field
                      name="outcome_type"
                      options={OUTCOME_TYPES}
                      component={SelectInput}
                      className="select-option"
                    />
                  </div>
                )}
                <div className="input-group">
                  <label className="input-label" htmlFor="disposition-name">
                    <div className="label-text">Disposition</div>
                  </label>
                  <AsyncValidateTextInput
                    type="text"
                    name="disposition"
                    id="disposition-name"
                    className="input-text"
                    placeholder="E.g Onboarding"
                    onBlur={validateCallDispositionName}
                    setAsyncValidatingState={setIsAsyncValidatingNameState}
                    onChange={(e) => change("disposition", e.target.value)}
                  />
                </div>
              </div>
              <footer className="relay-modal-footer">
                <button type="button" onClick={onCloseModal} className="button is-outlined">
                  Cancel
                </button>
                <button
                  type="submit"
                  className={`button is-link ${submitting && "is-loading-custom modal-btns"}`}
                  disabled={!online || submitting || hasValidationErrors || isAsyncValidatingName}
                >
                  Add Disposition
                </button>
              </footer>
            </div>
          </section>
        </form>
      )}
    />
  );
};

CallDispositionCreateModal.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  createCallDisposition: PropTypes.func.isRequired,
  handleCreateCallDisposition: PropTypes.func.isRequired
};

export default connect(null, {
  openToastr,
  asyncValidate,
  createCallDisposition
})(CallDispositionCreateModal);
