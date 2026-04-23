import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useRef, useState, useCallback } from "react";

import getPath from "../../config/url";
import Image from "../../components/image";
import TextInput from "../../components/inputs/textInput";
import generalNotification from "../../lib/notifications/general";
import asyncValidate from "../../actions/utilities/asyncValidate";
import tooltipIconImage from "../../public/images/tooltip-icon.svg";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import selectInput from "../../components/inputs/selectInput/selectInput";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";
import { FORM_SUBSCRIPTION, MERGE_VARIABLES_DATA_TYPES } from "../../config/form";
import updateMergeVariable from "../../actions/mergeVariables/updateMergeVariable";
import { parse422Errors, stripValueObject, dispatchOtherReplay } from "../../lib/object";

const MergeVariableEditModal = ({
  auth,
  online,
  openToastr,
  onCloseModal,
  asyncValidate,
  mergeVariable,
  addToMergeVariables,
  updateMergeVariable
}) => {
  const [error, setError] = useState(null);

  const updateErrorState = (value) => setError(value);

  const initialValues = useRef({
    data_key_name: mergeVariable.attributes.data_key_name,
    data_type: {
      label: mergeVariable.attributes.data_type,
      value: mergeVariable.attributes.data_type
    },
    fallback_value: mergeVariable.attributes.fallback_value
  });

  const [isAsyncValidatingDataKey, setIsAsyncValidatingDataKey] = useState(false);

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      const data = stripValueObject(values);
      data.id = mergeVariable.id;
      dispatchOtherReplay(onSubmit, values);
      return updateMergeVariable(data)
        .then((response) => {
          if (response.merge_variable) {
            addToMergeVariables(response);
            onCloseModal();
            openToastr(
              generalNotification({
                resource: "MergeVariableEditModal",
                notificationText: "Merge variable updated successfully."
              })
            );
          }
        })
        .catch((err) => parse422Errors(err, updateErrorState));
    },
    [online, openToastr, onCloseModal, mergeVariable.id, updateMergeVariable, addToMergeVariables]
  );

  const onDataKeyBlur = useCallback(
    (e, onAsyncValidation) => {
      const dataKeyName = e.target.value.trim();
      if (dataKeyName) {
        if (!online) {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Can't validate attribute when offline"
          });
          return;
        }

        onAsyncValidation({ asyncValidating: true });

        const {
          id,
          attributes: { category }
        } = mergeVariable;
        const params = { data_key_name: dataKeyName, category, id };
        const url = getPath("validateMergeVariableDataKeyName", {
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
    [asyncValidate, auth.organization.id, mergeVariable, online]
  );

  const onAsyncValidatingDataKey = useCallback(
    (validating) => {
      if (isAsyncValidatingDataKey !== validating) {
        setIsAsyncValidatingDataKey(validating);
      }
    },
    [isAsyncValidatingDataKey]
  );

  const validate = useCallback(
    (values) => {
      const errors = {};

      if (mergeVariable.attributes.category === "floating") {
        if (!values.data_key_name) {
          errors.data_key_name = "Attribute name is required!";
        }

        if (!values.data_type) {
          errors.data_type = "Attribute type is required!";
        }
      }

      // If errors is empty, the form is fine to submit.
      return errors;
    },
    [mergeVariable.attributes.category]
  );

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      keepDirtyOnReinitialize
      subscription={FORM_SUBSCRIPTION}
      initialValues={initialValues.current}
      render={({ form, errors, submitting, handleSubmit, hasValidationErrors }) => (
        <form onSubmit={handleSubmit}>
          <section className="relay-modal-wrapper">
            <div className="call-forwarding-modal relay-modal">
              <header className="relay-modal-header">
                <div className="relay-modal-header-text">Edit Attribute/Variable</div>
                <div role="presentation" onClick={onCloseModal} className="close-button" />
              </header>
              <div className="relay-modal-body form-body no-scroll">
                {error && <p className="error-toast">{error.detail}</p>}
                <div className="input-group">
                  <label className="input-label" htmlFor="attribute-type">
                    <div className="label-text">Attribute Type</div>
                  </label>
                  <p className="input-desc-text">{mergeVariable.attributes.category} Attribute</p>
                </div>

                <div className="input-group">
                  <label className="input-label" htmlFor="attribute-name">
                    <div className="label-text">Attribute Name</div>
                  </label>
                  {mergeVariable.attributes.category === "floating" ? (
                    <AsyncValidateTextInput
                      id="data-key"
                      name="data_key_name"
                      className="input-text"
                      onBlur={onDataKeyBlur}
                      placeholder="Attribute name"
                      error={errors.data_key_name}
                      setAsyncValidatingState={onAsyncValidatingDataKey}
                      onChange={(e) => form.change("data_key_name", e.target.value)}
                    />
                  ) : (
                    <p className="input-desc-text">{mergeVariable.attributes.data_key_name}</p>
                  )}
                </div>

                <div className="input-group">
                  <label className="input-label" htmlFor="attribute-data-format">
                    <div className="label-text">Specify Data Format</div>
                  </label>
                  {mergeVariable.attributes.category === "floating" ? (
                    <Field
                      usePortal
                      name="data_type"
                      placeholder="Data type"
                      component={selectInput}
                      options={MERGE_VARIABLES_DATA_TYPES}
                    />
                  ) : (
                    <p className="input-desc-text">{mergeVariable.attributes.data_type}</p>
                  )}
                </div>
                <div className="input-group">
                  <label className="input-label" htmlFor="attribute-fallback">
                    <div className="label-text">Fallback (if value is empty)</div>
                    <div className="tooltip-group is-short">
                      <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                      <div className="tooltip-content">
                        For example: &quot;Hi there&quot;, with &quot;there&quot; being the fallback value when the
                        contact has no name.
                        <div className="tooltip-content-ext" />
                      </div>
                    </div>
                  </label>
                  <Field
                    type="text"
                    component={TextInput}
                    name="fallback_value"
                    className="input-text"
                    id="attribute-fallback"
                    placeholder="Fall-back(if value is empty)"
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
                  disabled={!online || submitting || hasValidationErrors || isAsyncValidatingDataKey}
                >
                  Save Changes
                </button>
              </footer>
            </div>
          </section>
        </form>
      )}
    />
  );
};

MergeVariableEditModal.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  addToMergeVariables: PropTypes.func.isRequired,
  updateMergeVariable: PropTypes.func.isRequired,
  mergeVariable: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  asyncValidate,
  updateMergeVariable
})(MergeVariableEditModal);
