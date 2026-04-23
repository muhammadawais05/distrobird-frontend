import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import arrayMutators from "final-form-arrays";
import { useCallback, useEffect, useRef, useState } from "react";

import {
  getErrorTab,
  parse422Errors,
  dispatchOtherReplay,
  stringifyUrlAndParams
} from "../../../lib/object";
import PaymentFormBody from "./body";
import PaymentFormHeader from "./header";
import PaymentFormFooter from "./footer";
import getPath from "../../../config/url";
import {
  paymentFormTabFields,
  paymentFormFinalValues,
  paymentFormInitialValues
} from "../../../lib/resourceUtil/products";
import PaymentFormProgress from "./progress";
import getItems from "../../../actions/items/getItems";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import PaymentFormPreferencesTab from "./preferences/index";
import PaymentFormBasicDetailsTab from "./basicDetails/index";
import PaymentFormCustomFields from "./paymentFormCustomFields";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import createPaymentForm from "../../../actions/paymentForms/createPaymentForm";
import updatePaymentForm from "../../../actions/paymentForms/updatePaymentForm";
import PaymentConfirmationFields from "../../../components/payment/paymentConfirmationFields";
import updateOrganizationStat from "../../../actions/reports/organizationStats/updateOrganizationStat";

const CreatePaymentForm = ({
  action,
  auth,
  online,
  getItems,
  afterSave,
  paymentForm,
  asyncValidate,
  updatePaymentForm,
  createPaymentForm,
  organizationStat,
  updateOrganizationStat,
  closeCreatePaymentFormSlideOut
}) => {
  const [error, setError] = useState();
  const [currentStage, setCurrentStage] = useState(0);
  const [dataFetched, setDataFetched] = useState(false);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const setIsAsyncValidatingNameState = (validating) => {
    if (isAsyncValidatingName !== validating) {
      setIsAsyncValidatingName(validating);
    }
  };

  const stages = useRef([
    PaymentFormBasicDetailsTab,
    PaymentFormCustomFields,
    PaymentFormPreferencesTab,
    PaymentConfirmationFields
  ]);

  const titles = useRef([
    "Basic Details",
    "Custom Form Fields",
    "Preferences",
    "Confirmations"
  ]);

  const initialValues = useRef(paymentFormInitialValues(paymentForm, action));

  const finalForm = useRef();

  const fetchItems = useCallback(() => {
    const params = {
      type: "for_payment_form",
      payment_form_id: paymentForm.id
    };
    const url = stringifyUrlAndParams(
      getPath("itemsPath", { organization_id: auth.organization.id }).as,
      params
    );
    getItems(url, false).then((response) => {
      finalForm.current.change(
        "items",
        response.data.map((item) => item.attributes)
      );
      setDataFetched(true);
    });
  }, [getItems, auth.organization?.id, paymentForm.id]);

  useEffect(() => {
    if (!online || dataFetched) return;

    if (paymentForm) fetchItems();
  }, [
    online,
    fetchItems,
    dataFetched,
    paymentForm,
    auth.user.attributes.updated_at
  ]);

  const validateName = (e, onAsyncValidation) => {
    const name = e.target.value.trim();
    if (name.length) {
      if (name.toLowerCase() === paymentForm?.attributes?.name?.toLowerCase()) {
        onAsyncValidation({
          asyncValidating: false,
          asyncErrorMessage: ""
        });
        return;
      }

      if (!online) {
        onAsyncValidation({
          asyncValidating: true,
          asyncErrorMessage: "Can't validate name while offline."
        });
        return;
      }

      onAsyncValidation({
        asyncValidating: true
      });

      const params = { name };
      if (paymentForm) params.id = paymentForm.id;

      const url = getPath("validatePaymentFormName", {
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
            asyncErrorMessage: "Name has already been taken"
          });
        }
      });
    } else {
      onAsyncValidation({
        asyncErrorMessage: "",
        asyncValidating: false
      });
    }
  };

  const handleError = (err) => {
    const errors = parse422Errors(err, setError);
    if (err.status === 422) {
      const curStage = getErrorTab(errors, paymentFormTabFields);
      setCurrentStage(curStage);
    }
    return errors;
  };

  const submit = (values) => {
    if (!online) return undefined;

    dispatchOtherReplay(submit, values);

    const savePaymentForm =
      action === "edit" ? updatePaymentForm : createPaymentForm;

    return savePaymentForm({
      id: paymentForm?.id,
      payment_form: paymentFormFinalValues(values)
    })
      .then((response) => {
        if (action === "edit") {
          afterSave(response, false);
        } else {
          const payload = {
            payment_forms_count: organizationStat.payment_forms_count + 1
          };

          updateOrganizationStat(payload);
          afterSave(response, true);
        }
        closeCreatePaymentFormSlideOut();
      })
      .catch((err) => handleError(err));
  };

  const nextStage = () => setCurrentStage(currentStage + 1);

  const previousStage = () => setCurrentStage(currentStage - 1);

  const showBackButton = currentStage > 0;
  const isFinalStage = currentStage === stages.current.length - 1;

  return (
    <Form
      onSubmit={submit}
      mutators={{ ...arrayMutators }}
      subscription={FORM_SUBSCRIPTION}
      initialValues={initialValues.current}
      render={({ form, handleSubmit, submitting, hasValidationErrors }) => {
        finalForm.current = form;
        return (
          <>
            <PaymentFormHeader
              closeCreatePaymentFormSlideOut={closeCreatePaymentFormSlideOut}
              action={action}
            />
            <PaymentFormProgress
              titles={titles.current}
              currentStage={currentStage}
            />
            <PaymentFormBody
              auth={auth}
              form={form}
              error={error}
              online={online}
              stages={stages.current}
              currentStage={currentStage}
              validateName={validateName}
              setIsAsyncValidatingName={setIsAsyncValidatingNameState}
            />
            <PaymentFormFooter
              next={nextStage}
              submit={handleSubmit}
              prev={previousStage}
              isFinalStage={isFinalStage}
              showBackButton={showBackButton}
              disabled={
                !online ||
                submitting ||
                hasValidationErrors ||
                isAsyncValidatingName
              }
            />
          </>
        );
      }}
    />
  );
};

CreatePaymentForm.defaultProps = {
  paymentForm: null,
  action: "create"
};

CreatePaymentForm.propTypes = {
  action: PropTypes.string,
  online: PropTypes.bool.isRequired,
  getItems: PropTypes.func.isRequired,
  afterSave: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  paymentForm: PropTypes.instanceOf(Object),
  updatePaymentForm: PropTypes.func.isRequired,
  createPaymentForm: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  closeCreatePaymentFormSlideOut: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  getItems,
  asyncValidate,
  createPaymentForm,
  updatePaymentForm,
  updateOrganizationStat
})(CreatePaymentForm);
