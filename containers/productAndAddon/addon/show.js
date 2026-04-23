import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRouter } from "next/router";
import { useMemo, useState, useEffect, useCallback } from "react";

import Title from "./title";
import Summary from "./summary";
import BuyModal from "./buyModal";
import AddonHeader from "./header";
import CouponModal from "../couponModal";
import getPath from "../../../config/url";
import ReplaceCardModal from "../replaceCardModal";
import DistroModal from "../../../components/modal";
import CancellationModal from "../cancellationModal";
import BreadCrumb from "../../../components/breadCrumb";
import { checkMemberCan } from "../../common/can/member";
import { stringifyUrlAndParams } from "../../../lib/object";
import { useWithSWR } from "../../../components/swr/withSWR";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import generalNotification from "../../../lib/notifications/general";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import { EDIT_BILLING_DETAILS, VIEW_BILLING_DETAILS } from "../../../config/ability/constants";
import showPlatformSubscription from "../../../actions/platformSubscriptions/showPlatformSubscription";
import activatePlatformSubscription from "../../../actions/platformSubscriptions/activatePlatformSubscription";
import setPlatformSubscriptionUpdate from "../../../actions/platformSubscriptions/setPlatformSubscriptionUpdate";
import applyCouponToPlatformSubscription from "../../../actions/platformSubscriptions/applyCouponToPlatformSubscription";
import getSubscriptionTierBillablePlatformProducts from "../../../actions/subscriptionTierBillablePlatformProducts/getSubscriptionTierBillablePlatformProducts";

const VIEW_ACTIONS = [VIEW_BILLING_DETAILS];
const EDIT_ACTIONS = [EDIT_BILLING_DETAILS];

const Product = ({
  auth,
  online,
  openToastr,
  updatePrompt,
  updateAvailable,
  showPlatformSubscription,
  activatePlatformSubscription,
  setPlatformSubscriptionUpdate,
  applyCouponToPlatformSubscription,
  getSubscriptionTierBillablePlatformProducts
}) => {
  const router = useRouter();

  const [showBuyModal, setShowBuyModal] = useState(false);
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [showCancellationModal, setShowCancellationModal] = useState(false);
  const [showPaymentMethodModal, setShowPaymentMethodModal] = useState(false);

  const toggleShowCouponModal = useCallback(() => setShowCouponModal((show) => !show), []);
  const toggleShowBuyModal = useCallback(() => setShowBuyModal((show) => !show), []);
  const toggleShowCancellationModal = useCallback(() => setShowCancellationModal((show) => !show), []);
  const toggleShowPaymentMethodModal = useCallback(() => setShowPaymentMethodModal((show) => !show), []);

  const canView = checkMemberCan({ auth, actions: VIEW_ACTIONS });
  const canEdit = checkMemberCan({ auth, actions: EDIT_ACTIONS });

  const platformSubscriptionBaseUrl = useMemo(() => {
    if (!auth.organization?.id || !router.isReady) return "";

    return stringifyUrlAndParams(
      getPath("platformSubscriptionPath", {
        organization_id: auth.organization.id
      }).as,
      { subscription_tier_billable_platform_product_id: router.query.stbpp_id }
    );
  }, [auth.organization?.id, router]);

  const stbppsBaseUrl = useMemo(() => {
    if (!auth.organization?.id || !router.isReady) return "";

    return stringifyUrlAndParams(getPath("subscriptionTierBillablePlatformProductsPath").as, {
      filter_by: router.query.stbpp_id
    });
  }, [auth.organization?.id, router]);

  const fetchOn = () => canView;

  const {
    data: platformSubscriptionData,
    mutateData: mutatePlatformSubscriptionData,
    mutateDataResource: mutatePlatformSubscriptionDataResource
  } = useWithSWR({
    auth,
    online,
    fetchOn,
    fetcher: showPlatformSubscription,
    baseUrl: platformSubscriptionBaseUrl
  });

  const { data: stbppsData } = useWithSWR({
    auth,
    online,
    fetchOn,
    baseUrl: stbppsBaseUrl,
    fetcher: getSubscriptionTierBillablePlatformProducts
  });

  const coupon = Object.values(platformSubscriptionData?.stripe_coupon || {})[0];
  const platformPlan = Object.values(platformSubscriptionData?.platform_plan || {})[0];
  const platformSubscription = Object.values(platformSubscriptionData?.platform_subscription || {})[0];
  const stbpp = Object.values(stbppsData?.subscription_tier_billable_platform_product || {})[0];
  const card = Object.values(platformSubscriptionData?.card || {})[0];
  const platformAddon = Object.values(stbppsData?.platform_addon || {})[0];

  useEffect(() => {
    if (updateAvailable) {
      mutatePlatformSubscriptionData({}, true);
      setPlatformSubscriptionUpdate(false);
    }
  }, [updateAvailable, setPlatformSubscriptionUpdate, mutatePlatformSubscriptionData]);

  const afterBuyAddon = useCallback(
    (res) => {
      mutatePlatformSubscriptionData(res);
      openToastr(
        generalNotification({
          resource: "licenses",
          notificationText: "Purchase successful!!"
        })
      );
      toggleShowBuyModal();
    },
    [mutatePlatformSubscriptionData, openToastr, toggleShowBuyModal]
  );

  const afterReplaceCard = useCallback(
    (res) => {
      mutatePlatformSubscriptionData(res);
      toggleShowPaymentMethodModal();
    },
    [mutatePlatformSubscriptionData, toggleShowPaymentMethodModal]
  );

  const afterApplyCoupon = useCallback(
    (res) => {
      mutatePlatformSubscriptionData(res);
      openToastr(
        generalNotification({
          resource: "coupon",
          notificationText: "Coupon applied successfully"
        })
      );
      toggleShowCouponModal();
    },
    [mutatePlatformSubscriptionData, openToastr, toggleShowCouponModal]
  );

  const afterCancelSubscription = useCallback(
    (res) => {
      mutatePlatformSubscriptionData(res);
    },
    [mutatePlatformSubscriptionData]
  );

  const afterRemoveCoupon = useCallback(
    (res) => {
      mutatePlatformSubscriptionData(res);
      mutatePlatformSubscriptionDataResource("stripe_coupon");
      openToastr(
        generalNotification({
          resource: "coupon",
          notificationText: "Coupon removed successfully"
        })
      );
      updatePrompt({ open: false });
    },
    [openToastr, updatePrompt, mutatePlatformSubscriptionData, mutatePlatformSubscriptionDataResource]
  );

  const crumbs = useMemo(() => {
    if (!auth.organization?.attributes?.slug) return undefined;

    return [
      [
        "Billing",
        `${
          getPath("billingPath", {
            organization_id: auth.organization.attributes.slug
          }).as
        }`
      ],
      ["Addon details"]
    ];
  }, [auth.organization?.attributes?.slug]);

  const removeCoupon = useCallback(() => {
    updatePrompt({
      open: true,
      confirmText: "Remove",
      headerText: "Remove coupon",
      message: "Your coupon will be removed",
      disableWith: online ? undefined : "Remove",
      callback: () => {
        return applyCouponToPlatformSubscription({
          id: platformSubscription.id
        })
          .then(afterRemoveCoupon)
          .catch();
      }
    });
  }, [online, updatePrompt, afterRemoveCoupon, platformSubscription?.id, applyCouponToPlatformSubscription]);

  const activateSubscription = useCallback(() => {
    updatePrompt({
      open: true,
      confirmText: "Re-activate",
      headerText: "Re-activate subscription",
      message: "Your subscription will no longer be cancelled at the end of the current billing cycle",
      disableWith: online ? undefined : "Remove",
      callback: () => {
        return activatePlatformSubscription(platformSubscription.id)
          .then((res) => {
            mutatePlatformSubscriptionData(res);
            updatePrompt({ open: false });
          })
          .catch();
      }
    });
  }, [online, updatePrompt, platformSubscription?.id, activatePlatformSubscription, mutatePlatformSubscriptionData]);

  const renderBuyModal = useCallback(() => {
    return (
      <DistroModal
        open={showBuyModal}
        closeModal={toggleShowBuyModal}
        modalClass="start-sub-modal edit-plan-modal relay-modal"
      >
        <BuyModal
          auth={auth}
          card={card}
          stbpp={stbpp}
          coupon={coupon}
          online={online}
          platformPlan={platformPlan}
          afterBuyAddon={afterBuyAddon}
          toggleShowBuyModal={toggleShowBuyModal}
          platformSubscription={platformSubscription}
        />
      </DistroModal>
    );
  }, [
    auth,
    card,
    stbpp,
    coupon,
    online,
    platformPlan,
    showBuyModal,
    afterBuyAddon,
    toggleShowBuyModal,
    platformSubscription
  ]);

  const renderPaymentMethodModal = useCallback(() => {
    return (
      <DistroModal modalClass="relay-modal" open={showPaymentMethodModal} closeModal={toggleShowPaymentMethodModal}>
        <ReplaceCardModal
          auth={auth}
          card={card}
          online={online}
          afterSave={afterReplaceCard}
          close={toggleShowPaymentMethodModal}
          platformSubscription={platformSubscription}
        />
      </DistroModal>
    );
  }, [
    auth,
    card,
    online,
    afterReplaceCard,
    platformSubscription,
    showPaymentMethodModal,
    toggleShowPaymentMethodModal
  ]);

  const renderCouponModal = useCallback(() => {
    return (
      <DistroModal open={showCouponModal} modalClass="relay-modal" closeModal={toggleShowCouponModal}>
        <CouponModal
          online={online}
          platformPlan={platformPlan}
          afterSave={afterApplyCoupon}
          close={toggleShowCouponModal}
          platformSubscription={platformSubscription}
        />
      </DistroModal>
    );
  }, [online, platformPlan, showCouponModal, afterApplyCoupon, platformSubscription, toggleShowCouponModal]);

  return (
    <>
      {renderBuyModal()}
      {renderCouponModal()}
      {renderPaymentMethodModal()}
      {showCancellationModal && (
        <CancellationModal
          open
          auth={auth}
          online={online}
          product={platformAddon}
          platformSubscription={platformSubscription}
          afterCancelSubscription={afterCancelSubscription}
          closeCancellationModal={toggleShowCancellationModal}
        />
      )}
      <section className="dashboard-wrapper">
        <AddonHeader
          auth={auth}
          stbpp={stbpp}
          online={online}
          canEdit={canEdit}
          toggleShowBuyModal={toggleShowBuyModal}
          platformSubscription={platformSubscription}
          fetchedData={!!(platformSubscriptionData && stbppsData)}
        />
        <section className="dashboard-body">
          <div className="table-options-wrapper">
            <BreadCrumb crumbs={crumbs} />
          </div>
          <section className="billing-settings-container">
            <Title auth={auth} addonName={platformAddon?.attributes?.name} />
            <Summary
              auth={auth}
              stbppsData={stbppsData}
              removeCoupon={removeCoupon}
              activateSubscription={activateSubscription}
              toggleShowCouponModal={toggleShowCouponModal}
              platformSubscriptionData={platformSubscriptionData}
              toggleShowCancellationModal={toggleShowCancellationModal}
              toggleShowPaymentMethodModal={toggleShowPaymentMethodModal}
            />
          </section>
        </section>
      </section>
    </>
  );
};

Product.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  updateAvailable: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  showPlatformSubscription: PropTypes.func.isRequired,
  activatePlatformSubscription: PropTypes.func.isRequired,
  setPlatformSubscriptionUpdate: PropTypes.func.isRequired,
  applyCouponToPlatformSubscription: PropTypes.func.isRequired,
  getSubscriptionTierBillablePlatformProducts: PropTypes.func.isRequired
};

const mapStateToProps = ({ platformSubscriptionUpdate: { updateAvailable } }) => ({ updateAvailable });

export default connect(mapStateToProps, {
  openToastr,
  updatePrompt,
  showPlatformSubscription,
  activatePlatformSubscription,
  setPlatformSubscriptionUpdate,
  applyCouponToPlatformSubscription,
  getSubscriptionTierBillablePlatformProducts
})(Product);
