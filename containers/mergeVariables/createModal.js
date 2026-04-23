import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useState, useRef, useCallback } from "react";

import getPath from "../../config/url";
import Image from "../../components/image";
import DistroModal from "../../components/modal";
import TextInput from "../../components/inputs/textInput";
import generalNotification from "../../lib/notifications/general";
import asyncValidate from "../../actions/utilities/asyncValidate";
import tooltipIconImage from "../../public/images/tooltip-icon.svg";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import selectInput from "../../components/inputs/selectInput/selectInput";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";
import createMergeVariable from "../../actions/mergeVariables/createMergeVariable";
import { dispatchOtherReplay, parse422Errors, stripValueObject } from "../../lib/object";
import { FORM_WITH_VALUES, MERGE_VARIABLES_TYPES, MERGE_VARIABLES_DATA_TYPES } from "../../config/form";

// TODO: should floating attrs require a fallback value and data type?? add validation to backend if necessary

const MergeVariableCreateModal = ({
  auth,
  online,
  openToastr,
  asyncValidate,
  createMergeVariable,
  addToMergeVariables
}) => {
  const [open, setOpen] = useState(false);
  const [isAsyncValidatingDataKey, setIsAsyncValidatingDataKey] = useState(false);

  const formRef = useRef;
  const onAsyncValidationFunc = useRef();

  const onOpenModal = () => setOpen(true);
  const onCloseModal = () => setOpen(false);

  const [error, setError] = useState(null);

  const updateErrorState = useCallback((value) => setError(value), []);

  const onAsyncValidatingDataKey = useCallback(
    (validating) => {
      if (isAsyncValidatingDataKey !== validating) {
        setIsAsyncValidatingDataKey(validating);
      }
    },
    [isAsyncValidatingDataKey]
  );

  const onDataKeyBlur = useCallback(
    (e, onAsyncValidation) => {
      const dataKeyName = e.target.value.trim();
      const {
        values: { category }
      } = formRef.current.getState();
      if (dataKeyName && category?.value) {
        if (!online) {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Can't validate attribute when offline"
          });
          return;
        }

        onAsyncValidation({ asyncValidating: true });

        const params = { dataKeyName, category: category.value };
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
        onAsyncValidation({
          asyncErrorMessage: "",
          asyncValidating: false
        });
      }
    },
    [asyncValidate, auth.organization?.id, formRef, online]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      const data = stripValueObject(values);
      dispatchOtherReplay(onSubmit, values);
      return createMergeVariable(data)
        .then((response) => {
          addToMergeVariables(response);
          onCloseModal();
          openToastr(
            generalNotification({
              resource: "MergeVariableCreateModal",
              notificationText: "Merge variable created successfully."
            })
          );
        })
        .catch((err) => {
          return parse422Errors(err, updateErrorState);
        });
    },
    [online, openToastr, updateErrorState, addToMergeVariables, createMergeVariable]
  );

  const validate = useCallback((values) => {
    const errors = {};

    if (!values.data_key_name) {
      errors.data_key_name = "Attribute name is required!";
    }

    // If errors is empty, the form is fine to submit.
    return errors;
  }, []);

  const onChangeFormField = useCallback((form, values, category) => {
    if (values.category?.value !== category.value) {
      form.change("category", category);
      form.change("data_key_name", undefined);
      onAsyncValidationFunc.current({
        asyncErrorMessage: "",
        asyncValidating: false
      });
    }
  }, []);

  return (
    <>
      <button type="submit" onClick={onOpenModal} className="button is-rounded is-dark">
        Create merge variables
      </button>
      <DistroModal
        open={open}
        closeModal={onCloseModal}
        options={{ blockScroll: false }}
        modalClass="create-attribute-modal relay-modal"
      >
        <Form
          onSubmit={onSubmit}
          validate={validate}
          subscription={FORM_WITH_VALUES}
          render={({ form, errors, values, submitting, handleSubmit, hasValidationErrors }) => {
            formRef.current = form;
            return (
              <form onSubmit={handleSubmit}>
                <section className="relay-modal-wrapper">
                  <div className="call-forwarding-modal relay-modal">
                    <header className="relay-modal-header">
                      <div className="relay-modal-header-text">Create Attribute/Variable</div>
                      <div role="presentation" className="close-button" onClick={onCloseModal} />
                    </header>
                    <div className="relay-modal-body form-body no-scroll">
                      {error && <p className="error-toast">{error.detail}</p>}
                      <div className="input-group">
                        <label className="input-label" htmlFor="attribute-type">
                          <div className="label-text">Attribute Type</div>
                        </label>
                        <Field
                          top="-380%"
                          name="category"
                          component={selectInput}
                          className="select-option"
                          options={MERGE_VARIABLES_TYPES}
                          defaultValue={MERGE_VARIABLES_TYPES[0]}
                          onChange={(category) => {
                            onChangeFormField(form, values, category);
                          }}
                        />
                        <p className="input-desc-text">
                          Create a new attribute for your customers or prospects. E.g. favorite color, for your
                          prospects.
                        </p>
                      </div>
                      <div className="input-group">
                        <label className="input-label" htmlFor="attribute-name">
                          <div className="label-text">Attribute Name</div>
                        </label>
                        <AsyncValidateTextInput
                          id="data-key"
                          name="data_key_name"
                          className="input-text"
                          onBlur={onDataKeyBlur}
                          placeholder="Attribute name"
                          error={errors.data_key_name}
                          setAsyncValidatingState={onAsyncValidatingDataKey}
                          setOnAsyncValidation={(onAsyncValidation) => {
                            onAsyncValidationFunc.current = onAsyncValidation;
                          }}
                          onChange={(e) => form.change("data_key_name", e.target.value)}
                        />
                      </div>
                      <div className="input-group ">
                        <div className="single-line">
                          <div className="single-line-child">
                            <label className="input-label" htmlFor="attribute-fallback">
                              <div className="label-text">Fallback (if value is empty)</div>
                              <div className="tooltip-group is-short">
                                <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                                <div className="tooltip-content">
                                  For example: &quot;Hi there&quot;, with &quot;there&quot; being the fallback value
                                  when the contact has no name.
                                  <div className="tooltip-content-ext" />
                                </div>
                              </div>
                            </label>
                            <Field
                              id="fallback_value"
                              name="fallback_value"
                              component={TextInput}
                              className="input-text"
                              placeholder="Fall-back(if value is empty)"
                            />
                          </div>
                          <div className="single-line-child">
                            <label className="input-label ext-label-margin" htmlFor="attribute-data-format">
                              <div className="label-text">Specify Data Type</div>
                            </label>
                            <Field
                              usePortal
                              name="data_type"
                              placeholder="Data type"
                              component={selectInput}
                              className="select-option"
                              options={MERGE_VARIABLES_DATA_TYPES}
                              defaultValue={MERGE_VARIABLES_DATA_TYPES[0]}
                            />
                          </div>
                        </div>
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
                        Create Attribute
                      </button>
                    </footer>
                  </div>
                </section>
              </form>
            );
          }}
        />
      </DistroModal>
    </>
  );
};

MergeVariableCreateModal.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  createMergeVariable: PropTypes.func.isRequired,
  addToMergeVariables: PropTypes.func.isRequired
};

export default connect(null, {
  openToastr,
  asyncValidate,
  createMergeVariable
})(MergeVariableCreateModal);
