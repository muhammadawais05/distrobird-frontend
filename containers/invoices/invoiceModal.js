import Link from "next/link";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import arrayMutators from "final-form-arrays";
import { Form, Field } from "react-final-form";
import { useRef, useState } from "react";

import Items from "./slideout/items";
import getPath from "../../config/url";
import {
  modalFinalValues,
  modalInitialValues
} from "../../lib/resourceUtil/invoices";
import PersonCard from "../people/personCard";
import InvoiceNumber from "./slideout/number";
import { FORM_SUBSCRIPTION } from "../../config/form";
import TextInput from "../../components/inputs/textInput";
import createInvoice from "../../actions/invoices/createInvoice";
import suggestNumber from "../../actions/invoices/suggestNumber";
import asyncValidate from "../../actions/utilities/asyncValidate";
import { parse422Errors, dispatchOtherReplay } from "../../lib/object";
import updateOrganizationStat from "../../actions/reports/organizationStats/updateOrganizationStat";

const InvoiceModal = ({
  auth,
  cancel,
  online,
  person,
  channel,
  afterSave,
  clearbitData,
  createInvoice,
  asyncValidate,
  suggestNumber,
  organizationStat,
  updateOrganizationStat
}) => {
  const finalForm = useRef();
  const onValidation = useRef();
  const initialValues = useRef(
    modalInitialValues(channel, person, clearbitData)
  );

  const [error, setError] = useState(); // ToDo show error
  const [suggestedNumber, setSuggestedNumber] = useState();
  const [isAsyncValidatingNumber, setIsAsyncValidatingNumber] = useState(false);

  const setFinalForm = (form) => {
    finalForm.current = form;
  };

  const setOnAsyncValidation = (fn) => {
    onValidation.current = fn;
  };

  const generateNumber = () => {
    if (isAsyncValidatingNumber || !online) return;

    setIsAsyncValidatingNumber(true);
    onValidation.current({ asyncValidating: true });
    suggestNumber().then((response) => {
      finalForm.current.change("number", response.number);
      setIsAsyncValidatingNumber(false);
      setSuggestedNumber(response.number);
      onValidation.current({ asyncValidating: false });
    });
  };

  const setIsAsyncValidatingNumberState = (validating) => {
    if (isAsyncValidatingNumber !== validating) {
      setIsAsyncValidatingNumber(validating);
    }
  };

  const onNumberBlur = (e, onAsyncValidation) => {
    const number = e.target.value.trim();
    if (number.length) {
      if (number.toUpperCase() === suggestedNumber) {
        onAsyncValidation({
          asyncValidating: false,
          asyncErrorMessage: ""
        });
        return;
      }

      if (!online) {
        onAsyncValidation({
          asyncValidating: true,
          asyncErrorMessage: "Can't validate number while offline."
        });
        return;
      }

      onAsyncValidation({
        asyncValidating: true
      });
      const params = { number };

      const url = getPath("validateInvoiceNumber", {
        organization_id: auth.organization.id
      }).as;

      asyncValidate(url, params).then(({ valid }) => {
        onAsyncValidation({
          asyncValidating: !valid,
          asyncErrorMessage: valid ? "" : "Number has already been taken"
        });
      });
    } else {
      onAsyncValidation({
        asyncErrorMessage: "",
        asyncValidating: false
      });
    }
  };

  const submit = (values) => {
    if (online) {
      const params = modalFinalValues(values);

      dispatchOtherReplay(submit, values);

      return createInvoice(params)
        .then((response) => {
          const payload = {
            invoices_count: organizationStat.invoices_count + 1
          };

          updateOrganizationStat(payload);
          afterSave(response, true);
        })
        .catch((err) => parse422Errors(err, setError));
    }
  };

  return (
    <Form
      onSubmit={submit}
      mutators={{ ...arrayMutators }}
      subscription={FORM_SUBSCRIPTION}
      initialValues={initialValues.current}
      render={({ form, handleSubmit, submitting, hasValidationErrors }) => {
        setFinalForm(form);
        return (
          <>
            <header className="relay-modal-header">
              <div className="relay-modal-header-text">Request payment</div>
              <div className="close-button" onClick={cancel} />
            </header>
            <div className="relay-modal-body form-body">
              <PersonCard person={initialValues.current.channel} />
              <div className="input-group">
                <label className="input-label">
                  <div className="label-text">Invoice title</div>
                </label>
                <Field
                  name="title"
                  className="input-text"
                  component={TextInput}
                  validate={(value) => (value ? undefined : "Required")}
                />
              </div>
              <Items
                auth={auth}
                form={form}
                online={online}
                organizationStat={organizationStat}
              />
              <InvoiceNumber
                form={form}
                onNumberBlur={onNumberBlur}
                generateNumber={generateNumber}
                setOnAsyncValidation={setOnAsyncValidation}
                setIsAsyncValidatingNumberState={
                  setIsAsyncValidatingNumberState
                }
              />
              <div className="input-group">
                <p>
                  To configure reminders and due date for this payment request,{" "}
                  <Link
                    {...getPath("invoicesPath", {
                      organization_id: auth.organization.attributes.slug
                    })}
                  >
                    go to Invoice settings.
                  </Link>
                </p>
              </div>
            </div>
            <footer className="relay-modal-footer">
              <button
                type="button"
                onClick={cancel}
                disabled={submitting}
                className="button is-outlined"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSubmit}
                className="button is-link"
                disabled={!online || submitting || hasValidationErrors}
              >
                Send invoice
              </button>
            </footer>
          </>
        );
      }}
    />
  );
};

InvoiceModal.defaultProps = {
  clearbitData: undefined
};

InvoiceModal.propTypes = {
  online: PropTypes.bool.isRequired,
  cancel: PropTypes.func.isRequired,
  afterSave: PropTypes.func.isRequired,
  createInvoice: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  suggestNumber: PropTypes.func.isRequired,
  clearbitData: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  person: PropTypes.instanceOf(Object).isRequired,
  channel: PropTypes.instanceOf(Object).isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  suggestNumber,
  createInvoice,
  asyncValidate,
  updateOrganizationStat
})(InvoiceModal);
