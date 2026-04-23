import Head from "next/head";
import PropTypes from "prop-types";
import { useCallback } from "react";
import { connect } from "react-redux";

import Theme from "./theme";
import Stripe from "./stripe";
import DistroModal from "../modal";
import useAppName from "../hooks/useAppName";
import { doNothing } from "../../lib/object";
import useOrgBalance from "../hooks/useOrgBalance";
import Prompt from "../../containers/common/prompt";
import TaskIndex from "../../containers/common/tasks";
import useUpgradeModal from "../hooks/useUpgradeModal";
import GlobalSlideOut from "../slideOut/globalSlideOut";
import updatePrompt from "../../actions/prompt/updatePrompt";
import NavigatorSlideOut from "../slideOut/navigatorSlideOut";
import SmallSidebar from "../../containers/common/smallSidebar";
import LogoutOverlay from "../../containers/common/logoutOverlay";
import SignInModal from "../../containers/auth/signIn/signInModal";
import AddCreditModal from "../../containers/plansAndBilling/addCreditModal";
import FeatureUpgradeModal from "../../containers/plansAndBilling/featureUpgradeModal";
import BillingUpgradeModal from "../../containers/plansAndBilling/productsUpgradeModal";
import updateFeatureUpgradeModal from "../../actions/organizations/updateFeatureUpgradeModal";

import "bulma/css/bulma.min.css";
import "bulma-divider/dist/css/bulma-divider.min.css";

import mainStyles from "../css/main";
import ruleStyles from "../css/rules";
import slideoutsStyles from "../css/slideouts";
import relayFormsStyles from "../css/relay-forms";
import emptyStateStyles from "../css/empty-states";
import relayModalsStyles from "../css/relay-modals";
import cookieNoticeStyles from "../css/cookieNotice";
import dropdownMenuStyles from "../css/dropdown-menu";
import notificationStyles from "../css/notifications";
import customToggleStyles from "../css/custom-toggle";

const Dashboard = ({
  auth,
  title,
  online,
  children,
  openPrompt,
  description,
  extraClasses,
  updatePrompt,
  openSignInModal,
  navigatorSlideOut,
  featureUpgradeModal,
  openBillingUpgradeModal,
  updateFeatureUpgradeModal
}) => {
  useUpgradeModal();

  const appName = useAppName();
  const { toggleAddCredit, showAddCreditModal } = useOrgBalance();

  const closePrompt = useCallback(() => updatePrompt({ open: false }), [updatePrompt]);

  const renderPrompt = useCallback(() => {
    return (
      <DistroModal open={openPrompt} closeModal={closePrompt} modalClass="confirmation-modal short relay-modal">
        <Prompt online={online} closePrompt={closePrompt} />
      </DistroModal>
    );
  }, [closePrompt, online, openPrompt]);

  const closeAddCreditModal = useCallback(() => {
    toggleAddCredit(true);
  }, [toggleAddCredit]);

  const renderAddCredit = useCallback(() => {
    return (
      <DistroModal
        open={showAddCreditModal}
        closeModal={closeAddCreditModal}
        modalClass="balance-topup-modal relay-modal"
      >
        <AddCreditModal
          auth={auth}
          online={online}
          organization={auth.organization}
          closeAddCreditModal={closeAddCreditModal}
        />
      </DistroModal>
    );
  }, [auth, online, closeAddCreditModal, showAddCreditModal]);

  const renderBillingUpgradeModal = useCallback(() => {
    return (
      <DistroModal
        closeModal={doNothing}
        open={openBillingUpgradeModal}
        options={{
          closeOnEsc: false,
          closeOnOverlayClick: false
        }}
        modalClass="start-sub-modal relay-modal"
      >
        <BillingUpgradeModal online={online} auth={auth} />
      </DistroModal>
    );
  }, [auth, online, openBillingUpgradeModal]);

  const renderFeatureUpgradeModal = useCallback(() => {
    const { open, productKey, featureKey, permissionKey, permissionValue } = featureUpgradeModal;
    return (
      <DistroModal
        open={open}
        options={{
          closeOnEsc: false,
          closeOnOverlayClick: false
        }}
        modalClass="upgrade-dialogue relay-modal"
      >
        <FeatureUpgradeModal
          auth={auth}
          online={online}
          productKey={productKey}
          featureKey={featureKey}
          permissionKey={permissionKey}
          title={featureUpgradeModal.title}
          permissionValue={permissionValue}
          closeModal={() => updateFeatureUpgradeModal()}
        />
      </DistroModal>
    );
  }, [auth, featureUpgradeModal, online, updateFeatureUpgradeModal]);

  const renderSignInModal = useCallback(() => {
    return (
      <DistroModal open={openSignInModal} closeModal={doNothing} modalClass="relay-modal new">
        <SignInModal online={online} />
      </DistroModal>
    );
  }, [online, openSignInModal]);

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta key="description" name="description" content={description} />
      </Head>
      <Theme />
      <Stripe online={online}>
        <main id="main-wrapper" className={extraClasses}>
          <TaskIndex auth={auth} online={online} />
          <SmallSidebar auth={auth} online={online} showNavigatorSlideout={navigatorSlideOut.showSlideOut} />
          {auth.user && auth.organization && renderSignInModal()}
          <style jsx>{mainStyles}</style>
          <style jsx>{ruleStyles}</style>
          <style jsx>{cookieNoticeStyles}</style>
          <style jsx>{customToggleStyles}</style>
          <style jsx>{slideoutsStyles}</style>
          <style jsx>{relayModalsStyles}</style>
          <style jsx>{relayFormsStyles}</style>
          <style jsx>{dropdownMenuStyles}</style>
          <style jsx>{emptyStateStyles}</style>
          <style jsx>{notificationStyles}</style>
          <GlobalSlideOut online={online} auth={auth} />
          <LogoutOverlay />
          {children}
          {!online && (
            <article className="notification-card for-offline">
              <div className="notification-details-wrapper">
                <p>
                  <b>Oop! You’re offline.</b>
                  {` ${appName} will automatically
                  reconnect when you’re back online.`}
                </p>
              </div>
            </article>
          )}
          {renderPrompt()}
          {renderAddCredit()}
          {renderBillingUpgradeModal()}
          {renderFeatureUpgradeModal()}
          <NavigatorSlideOut navigatorSlideOut={navigatorSlideOut} />
        </main>
      </Stripe>
    </>
  );
};

Dashboard.defaultProps = {
  title: "",
  description: "",
  extraClasses: "",
  openSignInModal: false
};

Dashboard.propTypes = {
  title: PropTypes.string,
  description: PropTypes.string,
  extraClasses: PropTypes.string,
  openSignInModal: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  children: PropTypes.node.isRequired,
  openPrompt: PropTypes.bool.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  openBillingUpgradeModal: PropTypes.bool.isRequired,
  updateFeatureUpgradeModal: PropTypes.func.isRequired,
  navigatorSlideOut: PropTypes.instanceOf(Object).isRequired,
  featureUpgradeModal: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({
  prompt,
  navigatorSlideOut,
  billingUpgradeModal,
  featureUpgradeModal,
  auth: { openModal }
}) => ({
  navigatorSlideOut,
  featureUpgradeModal,
  openPrompt: prompt.open,
  openSignInModal: openModal,
  openBillingUpgradeModal: billingUpgradeModal.open
});

export default connect(mapStateToProps, {
  updatePrompt,
  updateFeatureUpgradeModal
})(Dashboard);
