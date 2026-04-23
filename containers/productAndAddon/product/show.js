import { useRef, useMemo, useState, useEffect, useCallback } from "react";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRouter } from "next/router";

import Title from "./title";
import Summary from "./summary";
import ProductHeader from "./header";
import Licenses from "./licenses/list";
import CouponModal from "../couponModal";
import getPath from "../../../config/url";
import ReplaceCardModal from "../replaceCardModal";
import DistroModal from "../../../components/modal";
import CancellationModal from "../cancellationModal";
import BreadCrumb from "../../../components/breadCrumb";
import { checkMemberCan } from "../../common/can/member";
import AssignLicensesModal from "./licenses/assignModal";
import BuyLicenseModal from "./licenses/buyLicenseModal";
import { stringifyUrlAndParams } from "../../../lib/object";
import { useWithSWR } from "../../../components/swr/withSWR";
import BillingFrequencyModal from "../billingFrequencyModal";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import generalNotification from "../../../lib/notifications/general";
import destroyLicense from "../../../actions/licenses/destroyLicense";
import unassignLicense from "../../../actions/licenses/unassignLicense";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import { EDIT_BILLING_DETAILS, VIEW_BILLING_DETAILS } from "../../../config/ability/constants";
import showPlatformSubscription from "../../../actions/platformSubscriptions/showPlatformSubscription";
import activatePlatformSubscription from "../../../actions/platformSubscriptions/activatePlatformSubscription";
import setPlatformSubscriptionUpdate from "../../../actions/platformSubscriptions/setPlatformSubscriptionUpdate";
import applyCouponToPlatformSubscription from "../../../actions/platformSubscriptions/applyCouponToPlatformSubscription";
import getSubscriptionTierBillablePlatformProducts from "../../../actions/subscriptionTierBillablePlatformProducts/getSubscriptionTierBillablePlatformProducts";

const VIEW_ACTIONS = [VIEW_BILLING_DETAILS];
const EDIT_ACTIONS = [EDIT_BILLING_DETAILS];

// TODO Break this file down further

const Product = ({
  auth,
  online,
  openToastr,
  updatePrompt,
  destroyLicense,
  updateAvailable,
  unassignLicense,
  showPlatformSubscription,
  activatePlatformSubscription,
  setPlatformSubscriptionUpdate,
  applyCouponToPlatformSubscription,
  getSubscriptionTierBillablePlatformProducts
}) => {
  const router = useRouter();

  const resetLicenses = useRef();
  const selectedLicense = useRef();
  const onDeleteLicense = useRef();
  const onAddLicensesData = useRef();
  const licensesIndexData = useRef({});

  const [showCouponModal, setShowCouponModal] = useState(false);
  const [showBuyLicensesModal, setShowBuyLicensesModal] = useState(false);
  const [showCancellationModal, setShowCancellationModal] = useState(false);
  const [showAssignLicenseModal, setShowAssignLicenseModal] = useState(false);
  const [showPaymentMethodModal, setShowPaymentMethodModal] = useState(false);
  const [showBillingFrequencyModal, setShowBillingFrequencyModal] = useState(false);

  const toggleShowCouponModal = useCallback(() => setShowCouponModal((show) => !show), []);
  const toggleShowCancellationModal = useCallback(() => setShowCancellationModal((show) => !show), []);
  const toggleShowPaymentMethodModal = useCallback(() => setShowPaymentMethodModal((show) => !show), []);
  const toggleShowBillingFrequencyModal = useCallback(() => setShowBillingFrequencyModal((show) => !show), []);
  const toggleShowAssignLicenseModal = useCallback((license) => {
    selectedLicense.current = license;
    setShowAssignLicenseModal((show) => !show);
  }, []);

  const canView = checkMemberCan({ auth, actions: VIEW_ACTIONS });
  const canEdit = checkMemberCan({ auth, actions: EDIT_ACTIONS });

  const setLicensesCallbacks = useCallback(({ reset, onAdd, onDelete }) => {
    resetLicenses.current = reset;
    onDeleteLicense.current = onDelete;
    onAddLicensesData.current = onAdd;
  }, []);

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

  const subscriptionTier = Object.values(stbppsData?.subscription_tier || {})[0];
  const platformFeatureGroup = Object.values(stbppsData?.platform_feature_group || {})[0];
  const coupon = Object.values(platformSubscriptionData?.stripe_coupon || {})[0];
  const platformPlan = Object.values(platformSubscriptionData?.platform_plan || {})[0];
  const platformSubscription = Object.values(platformSubscriptionData?.platform_subscription || {})[0];
  const stbpp = Object.values(stbppsData?.subscription_tier_billable_platform_product || {})[0];
  const card = Object.values(platformSubscriptionData?.card || {})[0];

  useEffect(() => {
    if (updateAvailable) {
      mutatePlatformSubscriptionData({}, true);
      setPlatformSubscriptionUpdate(false);
    }
  }, [updateAvailable, setPlatformSubscriptionUpdate, mutatePlatformSubscriptionData]);

  const navToProducts = useCallback(() => {
    updatePrompt({ open: false });
    router.push(
      `${
        getPath("billingPath", {
          organization_id: auth.organization.attributes.slug
        }).as
      }#tab=products`
    );
  }, [router, updatePrompt, auth.organization?.attributes?.slug]);

  const toggleShowBuyLicensesModal = useCallback(() => {
    if (showBuyLicensesModal) {
      setShowBuyLicensesModal(false);
    } else if (
      platformSubscription &&
      stbpp.attributes.restrictions.max_licenses &&
      platformSubscription.attributes.licenses_count >= stbpp.attributes.restrictions.max_licenses
    ) {
      updatePrompt({
        open: true,
        declineText: "No",
        callback: navToProducts,
        headerText: "Buy licenses",
        message: `Only ${stbpp.attributes.restrictions.max_licenses} licenses are allowed for ${subscriptionTier.attributes.name} tier. Would you like to buy from a higher tier?`
      });
    } else {
      setShowBuyLicensesModal(true);
    }
  }, [stbpp, updatePrompt, navToProducts, subscriptionTier, showBuyLicensesModal, platformSubscription]);

  const afterBuyLicenses = useCallback(
    (res) => {
      mutatePlatformSubscriptionData(res);
      openToastr(
        generalNotification({
          resource: "licenses",
          notificationText: "Purchase successful!! Your licenses will be active shortly."
        })
      );
      toggleShowBuyLicensesModal();
      resetLicenses.current();
    },
    [mutatePlatformSubscriptionData, openToastr, toggleShowBuyLicensesModal]
  );

  const afterAssignLicenses = useCallback(
    (res) => {
      const members = {};
      const licenses = {};
      const keys = Object.keys(res.license);
      let assignedLicensesCount = 0;
      let unassignedLicensesCount = 0;
      keys.forEach((key) => {
        if (licensesIndexData.current?.license?.[key]) {
          licenses[key] = res.license[key];
        }
        if (res.license[key].attributes.member_id) {
          assignedLicensesCount += 1;
          members[res.license[key].attributes.member_id] = res.member[res.license[key].attributes.member_id];
        } else if (licensesIndexData.current?.license?.[key]?.attributes?.member_id) {
          unassignedLicensesCount += 1;
        }
      });
      onAddLicensesData.current?.({ license: licenses, member: members });
      mutatePlatformSubscriptionDataResource("platform_subscription", platformSubscription.id, {
        assigned_licenses_count:
          platformSubscription.attributes.assigned_licenses_count + assignedLicensesCount - unassignedLicensesCount
      });
      openToastr(
        generalNotification({
          resource: "licenses",
          notificationText: `${assignedLicensesCount} license${
            assignedLicensesCount > 1 ? "s" : ""
          } assigned successfully!!`
        })
      );
      toggleShowAssignLicenseModal();
    },
    [
      openToastr,
      platformSubscription?.id,
      toggleShowAssignLicenseModal,
      mutatePlatformSubscriptionDataResource,
      platformSubscription?.attributes?.assigned_licenses_count
    ]
  );

  const afterRemoveLicense = useCallback(
    (license) => {
      const obj = {
        licenses_count: platformSubscription.attributes.licenses_count - 1
      };
      if (license.attributes.member_id) {
        obj.assigned_licenses_count = platformSubscription.attributes.assigned_licenses_count - 1;
      }
      mutatePlatformSubscriptionDataResource("platform_subscription", platformSubscription.id, obj);
      mutatePlatformSubscriptionDataResource("platform_plan", platformPlan.id, {
        quantity: platformPlan.attributes.quantity - 1
      });
      onDeleteLicense.current(license.id);
      openToastr(
        generalNotification({
          resource: "licenses",
          notificationText: "Removed license successfully"
        })
      );
      updatePrompt({ open: false });
    },
    [
      openToastr,
      updatePrompt,
      platformPlan?.id,
      platformSubscription?.id,
      platformPlan?.attributes.quantity,
      mutatePlatformSubscriptionDataResource,
      platformSubscription?.attributes.licenses_count,
      platformSubscription?.attributes.assigned_licenses_count
    ]
  );

  const afterUnassignLicense = useCallback(
    (res) => {
      onAddLicensesData.current?.({ license: res.license });
      mutatePlatformSubscriptionDataResource("platform_subscription", platformSubscription.id, {
        assigned_licenses_count: platformSubscription.attributes.assigned_licenses_count - 1
      });
      openToastr(
        generalNotification({
          resource: "licenses",
          notificationText: `Unassigned license successfully!!`
        })
      );
      updatePrompt({ open: false });
    },
    [
      mutatePlatformSubscriptionDataResource,
      openToastr,
      updatePrompt,
      platformSubscription?.id,
      platformSubscription?.attributes.assigned_licenses_count
    ]
  );

  const afterReplaceCard = useCallback(
    (res) => {
      mutatePlatformSubscriptionData(res);
      toggleShowPaymentMethodModal();
    },
    [mutatePlatformSubscriptionData, toggleShowPaymentMethodModal]
  );

  const afterBillingFrequencyUpdate = useCallback(
    (res) => {
      mutatePlatformSubscriptionData(res);
      toggleShowBillingFrequencyModal();
    },
    [mutatePlatformSubscriptionData, toggleShowBillingFrequencyModal]
  );

  const afterApplyCoupon = useCallback(
    (res) => {
      mutatePlatformSubscriptionData(res);
      toggleShowCouponModal();
    },
    [mutatePlatformSubscriptionData, toggleShowCouponModal]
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

  const afterCancelSubscription = useCallback(
    (res) => {
      mutatePlatformSubscriptionData(res);
    },
    [mutatePlatformSubscriptionData]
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
        }#tab=products`
      ],
      ["Product & License details"]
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

  const removeLicense = useCallback(
    (licenseId) => {
      const license = licensesIndexData.current.license[licenseId];
      updatePrompt({
        open: true,
        confirmText: "Remove",
        headerText: "Remove license",
        disableWith: online ? undefined : "Remove",
        callback: () => {
          return destroyLicense(licenseId)
            .then(() => afterRemoveLicense(license))
            .catch();
        },
        message: "Your license will be removed and assigned member will no longer have access to this product"
      });
    },
    [afterRemoveLicense, destroyLicense, online, updatePrompt]
  );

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

  const triggerUnassignLicense = useCallback(
    (license) => {
      updatePrompt({
        open: true,
        confirmText: "Unassign",
        headerText: "Unassign license",
        message: "Assigned member will no longer have access to this product",
        disableWith: online ? undefined : "Unassign",
        callback: () => {
          return unassignLicense(license.id).then(afterUnassignLicense).catch();
        }
      });
    },
    [afterUnassignLicense, online, unassignLicense, updatePrompt]
  );

  const renderBuyLicenseModal = useCallback(() => {
    return (
      <DistroModal
        open={showBuyLicensesModal}
        closeModal={toggleShowBuyLicensesModal}
        modalClass="start-sub-modal edit-plan-modal relay-modal"
      >
        <BuyLicenseModal
          auth={auth}
          card={card}
          stbpp={stbpp}
          coupon={coupon}
          online={online}
          platformPlan={platformPlan}
          afterBuyLicenses={afterBuyLicenses}
          platformSubscription={platformSubscription}
          toggleShowBuyLicensesModal={toggleShowBuyLicensesModal}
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
    afterBuyLicenses,
    platformSubscription,
    showBuyLicensesModal,
    toggleShowBuyLicensesModal
  ]);

  const renderAssignLicensesModal = useCallback(() => {
    return (
      <DistroModal modalClass="relay-modal" open={showAssignLicenseModal} closeModal={toggleShowAssignLicenseModal}>
        <AssignLicensesModal
          auth={auth}
          online={online}
          license={selectedLicense.current}
          afterAssignLicenses={afterAssignLicenses}
          platformSubscription={platformSubscription}
          platformFeatureGroup={platformFeatureGroup}
          toggleShowBuyLicensesModal={toggleShowAssignLicenseModal}
        />
      </DistroModal>
    );
  }, [
    auth,
    online,
    afterAssignLicenses,
    platformFeatureGroup,
    platformSubscription,
    showAssignLicenseModal,
    toggleShowAssignLicenseModal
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

  const renderBillingFrequencyModal = useCallback(() => {
    return (
      <DistroModal modalClass="relay-modal" open={showBillingFrequencyModal} closeModal={toggleShowPaymentMethodModal}>
        <BillingFrequencyModal
          stbpp={stbpp}
          online={online}
          platformPlan={platformPlan}
          platformSubscription={platformSubscription}
          afterBillingFrequencyUpdate={afterBillingFrequencyUpdate}
          toggleShowBillingFrequencyModal={toggleShowBillingFrequencyModal}
        />
      </DistroModal>
    );
  }, [
    stbpp,
    online,
    platformPlan,
    platformSubscription,
    showBillingFrequencyModal,
    afterBillingFrequencyUpdate,
    toggleShowPaymentMethodModal,
    toggleShowBillingFrequencyModal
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
      {renderCouponModal()}
      {renderBuyLicenseModal()}
      {renderPaymentMethodModal()}
      {renderAssignLicensesModal()}
      {renderBillingFrequencyModal()}
      {showCancellationModal && (
        <CancellationModal
          open
          auth={auth}
          online={online}
          product={platformFeatureGroup}
          platformSubscription={platformSubscription}
          afterCancelSubscription={afterCancelSubscription}
          closeCancellationModal={toggleShowCancellationModal}
        />
      )}
      <section className="dashboard-wrapper">
        <ProductHeader
          auth={auth}
          online={online}
          canEdit={canEdit}
          hasLicenses={!!platformSubscription}
          toggleShowBuyLicensesModal={toggleShowBuyLicensesModal}
          fetchedData={!!(platformSubscriptionData && stbppsData)}
          toggleShowAssignLicenseModal={toggleShowAssignLicenseModal}
        />
        <section className="dashboard-body">
          <div className="table-options-wrapper">
            <BreadCrumb crumbs={crumbs} />
          </div>
          <section className="billing-settings-container">
            <Title
              auth={auth}
              tierName={subscriptionTier?.attributes?.name}
              productName={platformFeatureGroup?.attributes?.name}
            />
            <Summary
              auth={auth}
              stbppsData={stbppsData}
              removeCoupon={removeCoupon}
              activateSubscription={activateSubscription}
              toggleShowCouponModal={toggleShowCouponModal}
              platformSubscriptionData={platformSubscriptionData}
              toggleShowBuyLicensesModal={toggleShowBuyLicensesModal}
              toggleShowCancellationModal={toggleShowCancellationModal}
              toggleShowPaymentMethodModal={toggleShowPaymentMethodModal}
              toggleShowAssignLicenseModal={toggleShowAssignLicenseModal}
              toggleShowBillingFrequencyModal={toggleShowBillingFrequencyModal}
            />
            <hr className="billing-divider" />
            <Licenses
              auth={auth}
              online={online}
              fetchOn={fetchOn}
              removeLicense={removeLicense}
              licensesIndexData={licensesIndexData}
              setLicensesCallbacks={setLicensesCallbacks}
              triggerUnassignLicense={triggerUnassignLicense}
              toggleShowAssignLicenseModal={toggleShowAssignLicenseModal}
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
  destroyLicense: PropTypes.func.isRequired,
  updateAvailable: PropTypes.bool.isRequired,
  unassignLicense: PropTypes.func.isRequired,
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
  destroyLicense,
  unassignLicense,
  showPlatformSubscription,
  activatePlatformSubscription,
  setPlatformSubscriptionUpdate,
  applyCouponToPlatformSubscription,
  getSubscriptionTierBillablePlatformProducts
})(Product);
