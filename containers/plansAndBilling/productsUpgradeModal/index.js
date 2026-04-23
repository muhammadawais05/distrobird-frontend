import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useStripe, useElements } from "@stripe/react-stripe-js";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import Steps from "./steps";
import Footer from "./footer";
// import Addons from "./addons";
import Checkout from "./checkout";
import Products from "./products";
import getPath from "../../../config/url";
import { FORM_WITH_VALUES } from "../../../config/form";
import { dispatchOtherReplay } from "../../../lib/object";
import { useWithSWR } from "../../../components/swr/withSWR";
import { createToken } from "../../../lib/resourceUtil/cards";
import buyLicenses from "../../../actions/licenses/buyLicenses";
import generalNotification from "../../../lib/notifications/general";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import { periodOptions, buildProductMatrix } from "../../../lib/resourceUtil/billing";
import updateBillingUpgradeModal from "../../../actions/organizations/updateBillingUpgradeModal";
import getSubscriptionTierBillablePlatformProducts from "../../../actions/subscriptionTierBillablePlatformProducts/getSubscriptionTierBillablePlatformProducts";

const UpgradeModal = ({
  auth,
  online,
  openToastr,
  buyLicenses,
  updateBillingUpgradeModal,
  getSubscriptionTierBillablePlatformProducts
}) => {
  const finalForm = useRef();

  const stripe = useStripe();
  const elements = useElements();

  const [cardError, setCardError] = useState("");
  const [currentStep, setCurrentStep] = useState(1);
  const [currentSubStep, setCurrentSubStep] = useState(1);

  const stbppsBaseUrl = useMemo(() => {
    return getPath("subscriptionTierBillablePlatformProductsPath").as;
  }, []);

  const { data: stbppsData } = useWithSWR({
    auth,
    online,
    baseUrl: stbppsBaseUrl,
    fetcher: getSubscriptionTierBillablePlatformProducts
  });

  const productMatrix = useMemo(() => {
    if (stbppsData) return buildProductMatrix(stbppsData);
    return undefined;
  }, [stbppsData]);

  const steps = useMemo(() => {
    Object.keys(productMatrix?.groups || {});
    return [
      {
        step: 1,
        component: Products,
        label: "Pick your plans",
        maxSubStep: Object.keys(productMatrix?.groups || {}).length
      },
      // {
      //   step: 2,
      //   maxSubStep: 1,
      //   component: Addons,
      //   label: "Select add-ons"
      // },
      {
        step: 2,
        maxSubStep: 1,
        component: Checkout,
        label: "Start subscription"
      }
    ];
  }, [productMatrix]);

  const nextStep = useCallback(() => {
    const step = steps[currentStep - 1];
    if (step.maxSubStep) {
      if (currentSubStep === step.maxSubStep) {
        setCurrentSubStep(1);
        setCurrentStep(currentStep + 1);
      } else {
        setCurrentSubStep(currentSubStep + 1);
      }
    } else if (currentStep !== steps.length) {
      setCurrentSubStep(1);
      setCurrentStep(currentStep + 1);
    }
  }, [currentStep, currentSubStep, steps]);

  const prevStep = useCallback(() => {
    const step = steps[currentStep - 1];
    const oldStep = steps[currentStep - 2];
    if (step.maxSubStep) {
      if (currentSubStep === 1) {
        setCurrentSubStep(oldStep.maxSubStep);
        setCurrentStep(currentStep - 1);
      } else {
        setCurrentSubStep(currentSubStep - 1);
      }
    } else if (currentStep !== 1) {
      setCurrentSubStep(oldStep.maxSubStep);
      setCurrentStep(currentStep - 1);
    }
  }, [currentStep, currentSubStep, steps]);

  const onSubmit = async (values) => {
    if (!online) return undefined;

    const params = {};
    if (values.continue_free_plan) {
      params.continue_free_plan = true;
    } else {
      const stbpps = {};
      Object.keys(values.products).forEach((stbppId) => {
        const product = values.products[stbppId];
        if (product.checked) {
          stbpps[stbppId] = {
            quantity: product.quantity,
            interval: product.billing_frequency.value
          };
        }
      });
      Object.keys(values.addons).forEach((stbppId) => {
        const addon = values.addons[stbppId];
        if (addon.checked) {
          stbpps[stbppId] = {
            quantity: addon.quantity,
            interval: periodOptions.month.value
          };
        }
      });
      params.subscription_tier_billable_platform_products = stbpps;
      if (values.card) {
        params.card_id = values.card.value;
      } else {
        const stripeData = await createToken(values, elements, stripe, (error) => setCardError(error));
        if (!stripeData) return undefined;

        params.stripe_data = stripeData;
      }
    }

    dispatchOtherReplay(buyLicenses, params);

    return buyLicenses(params)
      .then(() => {
        if (!params.continue_free_plan) {
          openToastr(
            generalNotification({
              resource: "platform_subscriptions",
              notificationText: "Purchased licenses successfully"
            })
          );
        }
        updateBillingUpgradeModal({ open: false });
      })
      .catch();
  };

  useEffect(() => {
    if (productMatrix && !finalForm.current?.getState()?.values?.products) {
      const addons = {};
      const products = {};
      Object.values(productMatrix.groups).forEach(({ stbpps }) => {
        Object.values(stbpps).forEach((stbpp) => {
          if (productMatrix.products[stbpp.id].tierName.toLowerCase() !== "free") {
            products[stbpp.id] = {
              checked: false,
              groupId: stbpp.attributes.billable_id,
              quantity: stbpp.attributes.restrictions.min_licenses,
              billing_frequency: periodOptions[stbpp.attributes.restrictions.plans[0]]
            };
          }
        });
      });
      Object.values(productMatrix.addons).forEach((addon) => {
        addons[addon.stbppId] = { quantity: 1, checked: false };
      });
      finalForm.current.change("addons", addons);
      finalForm.current.change("products", products);
    }
  }, [productMatrix]);

  const validate = (values) => {
    const errors = {};
    if (values.continue_free_plan) return errors;
    const step = steps[currentStep - 1];
    if (currentStep === steps.length && !(values.card || values.address)) {
      errors.payment_method = "required";
    }
    if (
      currentStep === 1 &&
      currentSubStep === step.maxSubStep &&
      !Object.values(values.products || {}).find(({ checked }) => checked)
    ) {
      errors.products = "required";
    }
    return errors;
  };

  const Step = steps[currentStep - 1].component;

  return (
    <Form
      validate={validate}
      onSubmit={onSubmit}
      subscription={FORM_WITH_VALUES}
      render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
        finalForm.current = form;
        return (
          <>
            <header className="relay-modal-header">
              <div className="relay-modal-header-text">Upgrade your plan</div>
            </header>
            <Steps currentStep={currentStep} steps={steps} />
            <Step
              auth={auth}
              form={form}
              values={values}
              stripe={stripe}
              online={online}
              cardError={cardError}
              productMatrix={productMatrix}
              currentSubStep={currentSubStep}
            />
            <Footer
              auth={auth}
              form={form}
              stripe={stripe}
              nextStep={nextStep}
              prevStep={prevStep}
              submitting={submitting}
              stepsCount={steps.length}
              handleSubmit={handleSubmit}
              productMatrix={productMatrix}
              currentSubStep={currentSubStep}
              currentStep={steps[currentStep - 1]}
              hasValidationErrors={hasValidationErrors}
              selectedProduct={!!Object.values(values.products || {}).find(({ checked }) => checked)}
            />
          </>
        );
      }}
    />
  );
};

UpgradeModal.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateBillingUpgradeModal: PropTypes.func.isRequired,
  getSubscriptionTierBillablePlatformProducts: PropTypes.func.isRequired
};

export default connect(null, {
  openToastr,
  buyLicenses,
  updateBillingUpgradeModal,
  getSubscriptionTierBillablePlatformProducts
})(UpgradeModal);
