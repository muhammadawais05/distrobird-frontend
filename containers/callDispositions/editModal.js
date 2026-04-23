import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field, Form } from "react-final-form";
import { useState, useRef, useCallback } from "react";

import getPath from "../../config/url";
import Image from "../../components/image";
import { FORM_WITH_VALUES } from "../../config/form";
import RadioInput from "../../components/inputs/radioInput";
import generalNotification from "../../lib/notifications/general";
import asyncValidate from "../../actions/utilities/asyncValidate";
import tooltipIconImage from "../../public/images/tooltip-icon.svg";
import { OUTCOME_TYPES, MAIN_OUTCOME_TYPES } from "../../config/call";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { parse422Errors, dispatchOtherReplay } from "../../lib/object";
import { updateCallDisposition } from "../../actions/callDispositions";
import SelectInput from "../../components/inputs/selectInput/selectInput";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";

const CallDispositionEditModal = ({
  auth,
  online,
  openToastr,
  onCloseModal,
  asyncValidate,
  callDisposition,
  updateCallDisposition,
  handleEditCallDisposition
}) => {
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
        if (disposition.toLowerCase() === callDisposition.attributes.disposition.toLowerCase()) {
          onAsyncValidation({
            asyncValidating: false,
            asyncErrorMessage: ""
          });
          return;
        }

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
        const params = { disposition, id: callDisposition.id };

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
    [online, asyncValidate, callDisposition.id, auth.organization.id, callDisposition.attributes.disposition]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(onSubmit, values);
      const data = {
        id: callDisposition.id,
        disposition: values.disposition,
        outcome_type: values.mode === "connected" ? values.outcome_type.value : ""
      };
      data.connected = values.mode === "connected";
      return updateCallDisposition(data)
        .then((response) => {
          if (response) {
            handleEditCallDisposition(response);
            onCloseModal();
            openToastr(
              generalNotification({
                resource: "CallDispositionEditModal",
                notificationText: "Call disposition updated successfully."
              })
            );
          }
        })
        .catch((err) => parse422Errors(err, setError));
    },
    [online, openToastr, onCloseModal, callDisposition.id, updateCallDisposition, handleEditCallDisposition]
  );

  const validate = useCallback((values) => {
    const errors = {};

    if (!values.disposition) {
      errors.name = "Disposition is required.";
    }

    return errors;
  }, []);

  const initialValueFunction = () => {
    return {
      disposition: callDisposition.attributes.disposition,
      mode: callDisposition.attributes.connected === true ? "connected" : "not-connected",
      outcome_type:
        MAIN_OUTCOME_TYPES[callDisposition.attributes.outcome_type] ||
        MAIN_OUTCOME_TYPES[Object.keys(MAIN_OUTCOME_TYPES)[0]]
    };
  };

  const formValues = useRef(initialValueFunction());

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      keepDirtyOnReinitialize
      subscription={FORM_WITH_VALUES}
      initialValues={formValues.current}
      render={({ values, submitting, handleSubmit, form: { change }, hasValidationErrors }) => (
        <form onSubmit={handleSubmit}>
          <section className="relay-modal-wrapper">
            <div className="call-forwarding-modal relay-modal">
              <header className="relay-modal-header">
                <div className="relay-modal-header-text">Edit Disposition</div>
                <div role="presentation" onClick={onCloseModal} className="close-button" />
              </header>
              <div className="relay-modal-body form-body no-scroll">
                {error && <p className="error-toast">{error.detail}</p>}
                <div className="input-group">
                  <label className="input-label" htmlFor="call-conntection-status">
                    <div className="label-text">Connection Status</div>
                    <div data-tip="Connection Status" className="tooltip-group">
                      <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                      <div className="tooltip-content">
                        Connection Status
                        <div className="tooltip-content-ext" />
                      </div>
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
                      <div data-tip="Outcome Type" className="tooltip-group">
                        <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                        <div className="tooltip-content">
                          Outcome Type
                          <div className="tooltip-content-ext" />
                        </div>
                      </div>
                    </label>
                    <Field
                      name="outcome_type"
                      options={OUTCOME_TYPES}
                      component={SelectInput}
                      className="select-option is-danger"
                    />
                  </div>
                )}

                <div className="input-group">
                  <label className="input-label" htmlFor="disposition-name">
                    <div className="label-text">Disposition</div>
                  </label>
                  <AsyncValidateTextInput
                    type="text"
                    placeholder=""
                    name="disposition"
                    id="disposition-name"
                    className="input-text"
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
                  Save Disposition
                </button>
              </footer>
            </div>
          </section>
        </form>
      )}
    />
  );
};

CallDispositionEditModal.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateCallDisposition: PropTypes.func.isRequired,
  handleEditCallDisposition: PropTypes.func.isRequired,
  callDisposition: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  asyncValidate,
  updateCallDisposition
})(CallDispositionEditModal);
