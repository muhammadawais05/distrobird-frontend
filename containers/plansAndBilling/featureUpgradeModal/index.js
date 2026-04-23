import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRef, useMemo, useState, useCallback } from "react";
import { useStripe, useElements } from "@stripe/react-stripe-js";

import getPath from "../../../config/url";
import {
  periodOptions,
  findUpgradeStbpps,
  pickUpgradeProduct,
  platformSubscriptionsByStbppId
} from "../../../lib/resourceUtil/billing";
import FeatureUpgradeModalForm from "./form";
import { FORM_WITH_VALUES } from "../../../config/form";
import { checkMemberCan } from "../../common/can/member";
import { NO_FOCUS_REVALIDATION } from "../../../config/swr";
import SuspenseComponent from "../../../components/suspense";
import { useWithSWR } from "../../../components/swr/withSWR";
import { createToken } from "../../../lib/resourceUtil/cards";
import buyLicenses from "../../../actions/licenses/buyLicenses";
import createRequest from "../../../actions/requests/createRequest";
import generalNotification from "../../../lib/notifications/general";
import { EDIT_BILLING_DETAILS } from "../../../config/ability/constants";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import { dispatchOtherReplay, stringifyUrlAndParams } from "../../../lib/object";
import showPlatformFeature from "../../../actions/platformFeatures/showPlatformFeature";
import FeatureUpgradeModalSkeleton from "../../../components/skeletons/billings/featureUpgradeModal";
import getPlatformSubscriptions from "../../../actions/platformSubscriptions/getPlatformSubscriptions";

const EDIT_ACTIONS = [EDIT_BILLING_DETAILS];
const PLATFORM_SUBSCRIPTION_PARAMS = { type: "for_feature_upgrade_modal" };

const FeatureUpgradeModal = ({
  auth,
  title,
  online,
  openToastr,
  productKey,
  featureKey,
  closeModal,
  buyLicenses,
  createRequest,
  permissionKey,
  permissionValue,
  showPlatformFeature,
  getPlatformSubscriptions
}) => {
  const stripe = useStripe();
  const elements = useElements();

  const canBuyLicense = checkMemberCan({ auth, actions: EDIT_ACTIONS });

  const [cardError, setCardError] = useState("");
  const [currentTab, setCurrentTab] = useState(0);
  const initialValues = useRef({ billing_frequency: periodOptions.month });

  const platformFeaturesBaseUrl = useMemo(() => {
    if (!auth.organization?.id) return "";

    return stringifyUrlAndParams(getPath("platformFeaturePath").as, {
      feature_key: featureKey
    });
  }, [auth.organization?.id, featureKey]);

  const platformSubscriptionsBaseUrl = useMemo(() => {
    if (!auth.organization?.id) return "";

    return getPath("platformSubscriptionsPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization?.id]);

  const { data: platformFeaturesData } = useWithSWR({
    auth,
    online,
    fetcher: showPlatformFeature,
    config: NO_FOCUS_REVALIDATION,
    baseUrl: platformFeaturesBaseUrl
  });

  const { data: platformSubscriptionsData } = useWithSWR({
    auth,
    online,
    config: NO_FOCUS_REVALIDATION,
    fetcher: getPlatformSubscriptions,
    params: PLATFORM_SUBSCRIPTION_PARAMS,
    baseUrl: platformSubscriptionsBaseUrl
  });

  const platformSubscriptionsByStbpp = useMemo(() => {
    if (!platformSubscriptionsData) return undefined;

    return platformSubscriptionsByStbppId(platformSubscriptionsData);
  }, [platformSubscriptionsData]);

  const productStbpps = useMemo(() => {
    if (!platformFeaturesData || !platformSubscriptionsByStbpp) return undefined;

    return findUpgradeStbpps(
      platformSubscriptionsByStbpp,
      platformFeaturesData,
      permissionValue,
      permissionKey,
      productKey
    );
  }, [productKey, permissionKey, permissionValue, platformFeaturesData, platformSubscriptionsByStbpp]);

  const stbpps = useMemo(() => {
    if (productStbpps && platformSubscriptionsByStbpp) {
      return productStbpps[pickUpgradeProduct(productStbpps, platformSubscriptionsByStbpp)];
    }
    return undefined;
  }, [platformSubscriptionsByStbpp, productStbpps]);

  const nextTab = useCallback(() => setCurrentTab((tab) => tab + 1), []);
  const prevTab = useCallback(() => setCurrentTab((tab) => tab - 1), []);

  const afterSubmit = useCallback(() => {
    openToastr(
      generalNotification({
        resource: "licenses",
        notificationText: canBuyLicense
          ? "Purchase successful!! Your upgrade will be completed soon."
          : "License request submitted successfully"
      })
    );
    closeModal();
  }, [canBuyLicense, closeModal, openToastr]);

  const upgrade = useCallback(
    async (values) => {
      if (!stripe) return undefined;

      const params = {
        assign_to_members: [auth.member.id],
        subscription_tier_billable_platform_products: {
          [values.stbppId]: {
            quantity: values.quantity,
            interval: values.billing_frequency.value
          }
        }
      };

      if (values.card) {
        params.card_id = values.card.value;
      } else {
        const stripeData = await createToken(values, elements, stripe, (error) => setCardError(error));
        if (!stripeData) return undefined;

        params.stripe_data = stripeData;
      }

      dispatchOtherReplay(buyLicenses, params);

      return buyLicenses(params).then(afterSubmit).catch();
    },
    [afterSubmit, auth.member.id, buyLicenses, elements, stripe]
  );

  const requestLicense = useCallback(
    (values) => {
      const params = { stbpp_id: values.stbppId };

      dispatchOtherReplay(createRequest, params);

      return createRequest(params).then(afterSubmit).catch();
    },
    [afterSubmit, createRequest]
  );

  const onSubmit = useCallback(
    async (values) => {
      if (!online) return undefined;

      return canBuyLicense ? upgrade(values) : requestLicense(values);
    },
    [canBuyLicense, online, requestLicense, upgrade]
  );

  const validate = useCallback((values) => {
    const errors = {};
    if (!values.stbppId) errors.stbppId = "Required";
    return errors;
  }, []);

  return (
    <div>
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">{title}</div>
        <div onClick={closeModal} className="close-button" />
      </header>
      <SuspenseComponent
        hasData
        auth={auth}
        data={stripe ? stbpps : undefined}
        skeleton={FeatureUpgradeModalSkeleton}
        component={() => (
          <Form
            validate={validate}
            onSubmit={onSubmit}
            subscription={FORM_WITH_VALUES}
            initialValues={initialValues.current}
            render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => (
              <FeatureUpgradeModalForm
                form={form}
                auth={auth}
                online={online}
                values={values}
                stbpps={stbpps}
                stripe={stripe}
                prevTab={prevTab}
                nextTab={nextTab}
                cardError={cardError}
                submitting={submitting}
                closeModal={closeModal}
                currentTab={currentTab}
                handleSubmit={handleSubmit}
                canBuyLicense={canBuyLicense}
                hasValidationErrors={hasValidationErrors}
                platformFeaturesData={platformFeaturesData}
                platformSubscriptionsByStbpp={platformSubscriptionsByStbpp}
              />
            )}
          />
        )}
      />
    </div>
  );
};

FeatureUpgradeModal.defaultProps = {
  productKey: undefined
};

FeatureUpgradeModal.propTypes = {
  productKey: PropTypes.string,
  online: PropTypes.bool.isRequired,
  title: PropTypes.string.isRequired,
  openToastr: PropTypes.func.isRequired,
  closeModal: PropTypes.func.isRequired,
  buyLicenses: PropTypes.func.isRequired,
  featureKey: PropTypes.string.isRequired,
  permissionValue: PropTypes.any.isRequired,
  permissionKey: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getPlatformSubscriptions: PropTypes.func.isRequired
};

export default connect(null, {
  openToastr,
  buyLicenses,
  createRequest,
  showPlatformFeature,
  getPlatformSubscriptions
})(FeatureUpgradeModal);
