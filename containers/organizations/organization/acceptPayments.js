import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState } from "react";

import Header from "../../common/header";
import CREDS from "../../../config/creds";
import getPath from "../../../config/url";
import Image from "../../../components/image";
import SuspenseComponent from "../../../components/suspense";
import stripeGreyImage from "../../../public/images/stripe-grey.svg";
import { nakedUrl, stringifyUrlAndParams, url } from "../../../lib/object";
import showOrganization from "../../../actions/organizations/showOrganization";
import InfoSkeleton from "../../../components/skeletons/billings/acceptPayment";

const AcceptPayments = ({ auth, online, showOrganization }) => {
  const [busy, setBusy] = useState(false);

  const account_connected = auth.organization?.attributes?.account_connected;

  const toStripeConnect = (response) => {
    location.href = stringifyUrlAndParams(CREDS.stripeExpressConnectUrl, {
      state: response.data.attributes.token,
      redirect_uri: `${url}/organizations/complete-stripe-connect/express`,
      client_id: CREDS[process.env.NEXT_PUBLIC_STAGE].stripe[nakedUrl].client_id
    });
  };

  const toExpressDashboard = (response) => {
    setBusy(false);
    window.open(response.data.attributes.stripe_login_link, "_blank", "noopener,noreferrer");
  };

  const goToStripe = () => {
    if (!online || busy) return;

    setBusy(true);
    const params = {
      type: account_connected ? "for_express_dashboard" : "for_stripe_connect"
    };
    const baseUrl = stringifyUrlAndParams(
      getPath("showOrganizationPath", {
        organization_id: auth.organization.id
      }).route,
      params
    );
    showOrganization(baseUrl, false)
      .then((response) => {
        account_connected ? toExpressDashboard(response) : toStripeConnect(response);
      })
      .catch(() => setBusy(false));
  };

  const renderInfo = () => {
    return (
      <div className="empty-state-wrapper">
        <div className="empty-state-stripe">
          <p className="stripe-text">
            We use Stripe to make sure you get paid on time and to keep your personal bank and details secure. Click{" "}
            <b>the button below</b> to
            {account_connected ? " see your stripe dashboard." : " set up your payments."}
          </p>
          <Image src={stripeGreyImage} alt="stripe logo" className="stripe-Image" />
        </div>
        <button type="button" onClick={goToStripe} disabled={!online || busy} className="button is-black">
          {account_connected ? "Go to Stripe" : "Setup Payments"}
        </button>
      </div>
    );
  };

  const renderSkeleton = () => <InfoSkeleton />;

  return (
    <section className="dashboard-wrapper">
      <Header title="Settings — Accept Payments" auth={auth} online={online} />
      <section className="dashboard-body">
        <section className="settings tab-content-wrapper is-opened">
          <div className="settings-block-wrapper empty">
            <SuspenseComponent auth={auth} component={renderInfo} skeleton={renderSkeleton} />
          </div>
        </section>
      </section>
    </section>
  );
};

AcceptPayments.propTypes = {
  online: PropTypes.bool.isRequired,
  showOrganization: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { showOrganization })(AcceptPayments);
