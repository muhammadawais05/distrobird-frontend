import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import arrayMutators from "final-form-arrays";
import { useState, useRef, useEffect } from "react";

import { getErrorTab, parse422Errors, dispatchOtherReplay } from "../../../lib/object";
import Delivery from "./delivery";
import Reminders from "./reminders";
import CreateInvoiceNav from "./nav";
import CreateInvoiceBody from "./body";
import BasicDetails from "./basicDetails";
import getPath from "../../../config/url";
import CreateInvoiceAmount from "./amount";
import CreateInvoiceFooter from "./footer";
import CreateInvoiceHeader from "./header";
import {
  setItems,
  tabFields,
  setReminders,
  setRecipients,
  defaultReminder,
  invoiceFinalValues,
  invoiceInitialValues,
  setPerson
} from "../../../lib/resourceUtil/invoices";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import { checkMemberCan } from "../../common/can/member";
import { timeZonesObject } from "../../../config/timeZones";
import showInvoice from "../../../actions/invoices/showInvoice";
import createInvoice from "../../../actions/invoices/createInvoice";
import updateInvoice from "../../../actions/invoices/updateInvoice";
import suggestNumber from "../../../actions/invoices/suggestNumber";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import { CREATE_PEOPLE } from "../../../config/ability/constants";
import PaymentConfirmationFields from "../../../components/payment/paymentConfirmationFields";
import updateOrganizationStat from "../../../actions/reports/organizationStats/updateOrganizationStat";

const CREATE_CPERSON_ACTIONS = [CREATE_PEOPLE];

const CreateInvoice = ({
  auth,
  online,
  invoice,
  afterSave,
  showInvoice,
  closeSlideOut,
  createInvoice,
  updateInvoice,
  asyncValidate,
  suggestNumber,
  organizationStat,
  updateOrganizationStat
}) => {
  const initialValues = useRef({
    timezone: timeZonesObject[auth.member.attributes.timezone],
    ...invoiceInitialValues(invoice)
  });

  const tabs = useRef([BasicDetails, Delivery, Reminders, PaymentConfirmationFields]);

  const finalForm = useRef();

  const setFinalForm = (form) => {
    finalForm.current = form;
  };

  const onValidation = useRef();

  const setOnAsyncValidation = (fn) => {
    onValidation.current = fn;
  };

  const [currentTab, setCurrentTab] = useState(0);
  const [error, setError] = useState(); // ToDo show error
  const [fetchingData, setFetchingData] = useState(!!invoice);
  const [suggestedNumber, setSuggestedNumber] = useState();
  const [isAsyncValidatingNumber, setIsAsyncValidatingNumber] = useState(false);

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
      if ((invoice && number === invoice.attributes.number) || number.toUpperCase() === suggestedNumber) {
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
      if (invoice) params.id = invoice.id;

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

  useEffect(() => {
    if (invoice && online && fetchingData) {
      showInvoice({ id: invoice.id }).then((response) => {
        const items = setItems(response);
        finalForm.current.change("items", items);
        const recipient = setPerson(response);
        finalForm.current.change("person", recipient);
        if (response.invoice_reminder) {
          const reminders = setReminders(response.invoice_reminder);
          finalForm.current.change("reminders", reminders);
        } else {
          finalForm.current.change("reminders", [defaultReminder]);
        }
        if (response.invoice_person) {
          const recipients = setRecipients(response);
          finalForm.current.change("recipients", recipients);
        } else {
          finalForm.current.change("recipients", []);
        }
        setFetchingData(false);
      });
    }
  }, [online, invoice, showInvoice, fetchingData, auth.organization?.id, auth.user?.attributes?.updated_at]);

  const submit = (values) => {
    if (online) {
      const params = invoiceFinalValues(values, invoice?.id);
      const saveInvoice = invoice ? updateInvoice : createInvoice;

      dispatchOtherReplay(submit, values);

      return saveInvoice(params)
        .then((response) => {
          if (invoice) {
            afterSave(response, false);
          } else {
            const payload = {
              invoices_count: organizationStat.invoices_count + 1
            };

            updateOrganizationStat(payload);
            afterSave(response, true);
          }
          closeSlideOut();
        })
        .catch((err) => {
          const collection = { person: "Customer" };
          const errors = parse422Errors(err, setError, collection);
          if (err.status === 422) setCurrentTab(getErrorTab(errors, tabFields));
          return errors;
        });
    }
  };

  const nextTab = () => setCurrentTab(currentTab + 1);

  const prevTab = () => setCurrentTab(currentTab - 1);

  const canCreatePerson = checkMemberCan({
    auth,
    actions: CREATE_CPERSON_ACTIONS
  });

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
            <CreateInvoiceHeader closeSlideout={closeSlideOut} />
            <article className="basic-details form-section is-active">
              <CreateInvoiceNav currentTab={currentTab} />
              <CreateInvoiceBody
                auth={auth}
                form={form}
                error={error}
                online={online}
                tabs={tabs.current}
                currentTab={currentTab}
                fetchingData={fetchingData}
                onNumberBlur={onNumberBlur}
                generateNumber={generateNumber}
                setIsAsyncValidatingNumberState={setIsAsyncValidatingNumberState}
                canCreatePerson={canCreatePerson}
                organizationStat={organizationStat}
                setOnAsyncValidation={setOnAsyncValidation}
              />
              <CreateInvoiceAmount auth={auth} />
              <CreateInvoiceFooter
                nextTab={nextTab}
                prevTab={prevTab}
                submit={handleSubmit}
                currentTab={currentTab}
                disabled={!online || submitting || fetchingData || hasValidationErrors || isAsyncValidatingNumber}
                tabLength={tabs.current.length}
              />
            </article>
          </>
        );
      }}
    />
  );
};

CreateInvoice.defaultProps = { invoice: undefined, customer: undefined };

CreateInvoice.propTypes = {
  online: PropTypes.bool.isRequired,
  afterSave: PropTypes.func.isRequired,
  invoice: PropTypes.instanceOf(Object),
  showInvoice: PropTypes.func.isRequired,
  customer: PropTypes.instanceOf(Object),
  createInvoice: PropTypes.func.isRequired,
  updateInvoice: PropTypes.func.isRequired,
  closeSlideOut: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  suggestNumber: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  showInvoice,
  createInvoice,
  suggestNumber,
  updateInvoice,
  asyncValidate,
  updateOrganizationStat
})(CreateInvoice);
