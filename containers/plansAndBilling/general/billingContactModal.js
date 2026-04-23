import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useRef, useState } from "react";

import getPath from "../../../config/url";
import FormLabel from "../../../components/formLabel";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import TextInput from "../../../components/inputs/textInput";
import EmailField from "../../../components/fields/emailField";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import generalNotification from "../../../lib/notifications/general";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import { dispatchOtherReplay, parse422Errors } from "../../../lib/object";
import PhoneNumberField from "../../../components/fields/phoneNumberField";
import updateBillingContact from "../../../actions/billingContacts/updateBillingContact";
import createBillingContact from "../../../actions/billingContacts/createBillingContact";

const BillingContactModal = ({
  auth,
  close,
  online,
  afterSave,
  openToastr,
  asyncValidate,
  billingContact,
  updateBillingContact,
  createBillingContact
}) => {
  const [error, setError] = useState(false);
  const [isAsyncValidatingEmail, setIsAsyncValidatingEmail] = useState(false);

  const setIsAsyncValidatingEmailState = (validating) => {
    if (isAsyncValidatingEmail !== validating) {
      setIsAsyncValidatingEmail(validating);
    }
  };

  const onEmailBlur = (e, onAsyncValidation) => {
    const email = e.target.value.trim();

    // Please run async validations only if there is a text input
    if (email.length) {
      if (email.toLowerCase() === billingContact?.attributes.email.toLowerCase()) {
        onAsyncValidation({
          asyncValidating: false,
          asyncErrorMessage: ""
        });
        return;
      }

      if (!online) {
        onAsyncValidation({
          asyncValidating: true,
          asyncErrorMessage: "Can't validate email while offline."
        });
        return;
      }

      onAsyncValidation({
        asyncValidating: true
      });

      const params = { email };
      if (billingContact) params.id = billingContact.id;

      asyncValidate(
        getPath("validateBillingContactEmail", {
          organization_id: auth.organization.id
        }).as,
        params
      ).then((response) => {
        if (response.success) {
          const asyncErrorMessage = response.response.reason?.length
            ? response.response.did_you_mean
              ? `Did you mean ${response.response.did_you_mean}`
              : "Email is invalid"
            : "";
          onAsyncValidation({
            asyncErrorMessage,
            asyncWarningMessage: "",
            asyncValidating: !!asyncErrorMessage
          });
        } else {
          onAsyncValidation({
            asyncValidating: true,
            asyncWarningMessage: "",
            asyncErrorMessage: "Email already exists"
          });
        }
      });
    } else {
      onAsyncValidation({
        asyncErrorMessage: "",
        asyncValidating: false,
        asyncWarningMessage: ""
      });
    }
  };

  const initialValues = useRef({
    id: billingContact?.id,
    name: billingContact?.attributes.name,
    email: billingContact?.attributes.email,
    job_title: billingContact?.attributes.job_title,
    is_default: billingContact?.attributes.is_default,
    phone_number: billingContact?.attributes.phone_number
  });

  const submit = async (values) => {
    if (!online) return undefined;
    const saveBillingContact = billingContact ? updateBillingContact : createBillingContact;

    dispatchOtherReplay(saveBillingContact, values);

    return saveBillingContact(values)
      .then((res) => {
        afterSave(res);
        openToastr(
          generalNotification({
            resource: "billing-contacts",
            notificationText: `Billing contact ${billingContact ? "updated" : "added"} successfully`
          })
        );
      })
      .catch((err) => {
        return parse422Errors(err, setError);
      });
  };

  return (
    <Form
      onSubmit={submit}
      subscription={FORM_SUBSCRIPTION}
      initialValues={initialValues.current}
      render={({ form, errors, submitting, handleSubmit, hasValidationErrors }) => (
        <form onSubmit={handleSubmit}>
          <header className="relay-modal-header">
            <div className="relay-modal-header-text">Add billing contact</div>
            <div className="close-button" onClick={close}></div>
          </header>
          <div className="relay-modal-body form-body no-scroll">
            {error && <p className="error-toast">{error.detail}</p>}
            <div className="input-group">
              <FormLabel label="Name" />
              <Field
                name="name"
                component={TextInput}
                className="input-text"
                validate={(val) => (val?.trim() ? undefined : "Required")}
              />
            </div>
            <div className="input-group">
              <FormLabel label="Job title" />
              <Field name="job_title" component={TextInput} className="input-text" />
            </div>
            <div className="input-group">
              <EmailField
                validateField
                labelText="Email"
                asyncValidateField
                id="email-address"
                placeholder="Email"
                change={form.change}
                error={errors.email}
                onBlur={onEmailBlur}
                className="input-text"
                setIsAsyncValidatingState={setIsAsyncValidatingEmailState}
              />
            </div>
            <div className="input-group">
              <PhoneNumberField
                requiredField
                name="phone_number"
                change={form.change}
                labelText="Phone number"
                id="billing_phone_number"
                inputClassName="input-text"
              />
            </div>
          </div>
          <footer className="relay-modal-footer ">
            <button type="button" onClick={close} disabled={submitting} className="button is-outlined">
              Cancel
            </button>
            <button
              type="submit"
              disabled={!online || submitting || hasValidationErrors || isAsyncValidatingEmail}
              className={`button is-link ${submitting ? " is-loading-custom" : ""}`}
            >
              {submitting ? "Saving" : "Save"}
            </button>
          </footer>
        </form>
      )}
    />
  );
};

BillingContactModal.defaultProps = {
  billingContact: null
};

BillingContactModal.propTypes = {
  close: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  afterSave: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  billingContact: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  createBillingContact: PropTypes.func.isRequired,
  updateBillingContact: PropTypes.func.isRequired
};

export default connect(null, {
  openToastr,
  asyncValidate,
  updateBillingContact,
  createBillingContact
})(BillingContactModal);
