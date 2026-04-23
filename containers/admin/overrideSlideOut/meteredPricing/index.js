import PropTypes from "prop-types";
import { useState } from "react";

import Nav from "./nav";
import Voice from "./voice";
import Number from "./numbers";
import Messaging from "./messaging";
import OtherMeteredFees from "./otherMeteredfees";

const tabs = {
  numbers: { label: "Phone numbers", component: Number },
  messaging: { label: "Messaging", component: Messaging },
  voice: { label: "Voice", component: Voice },
  others: { label: "Others", component: OtherMeteredFees }
};

const MeteredPricing = ({ auth, online, partnerId, organization }) => {
  const [currentTab, setCurrentTab] = useState("numbers");

  const Component = tabs[currentTab].component;

  return (
    <>
      <div className="user-info-block">
        <div className="user-info-head">
          <b>Pricing on metered services</b>
        </div>
      </div>
      <Nav tabs={tabs} currentTab={currentTab} setCurrentTab={setCurrentTab} />
      <Component auth={auth} online={online} partnerId={partnerId} organization={organization} />
    </>
  );
};

MeteredPricing.defaultProps = {
  partnerId: undefined
};

MeteredPricing.propTypes = {
  partnerId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organization: PropTypes.instanceOf(Object).isRequired
};

export default MeteredPricing;
