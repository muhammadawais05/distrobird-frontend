import PropTypes from "prop-types";

import Overrides from "./overrides";
import SlideOutHeader from "./header";
import AccountType from "./accountType";
import SmsThroughput from "./smsThroughput";
import MeteredPricing from "./meteredPricing";

const OverrideSlideOut = ({ auth, onAdd, online, partnerId, organization, closeSlideOut }) => {
  return (
    <>
      <SlideOutHeader closeSlideOut={closeSlideOut} organization={organization} />
      <section className="slideout-body admin-slideout">
        <section className="slideout-content-wrapper is-active">
          <AccountType auth={auth} onAdd={onAdd} online={online} partnerId={partnerId} organization={organization} />
          <hr className="user-info-divider" />
          <Overrides auth={auth} online={online} partnerId={partnerId} organization={organization} />
          <hr className="user-info-divider" />
          <SmsThroughput auth={auth} onAdd={onAdd} online={online} partnerId={partnerId} organization={organization} />
          <hr className="user-info-divider" />
          <MeteredPricing auth={auth} online={online} partnerId={partnerId} organization={organization} />
          <hr className="user-info-divider" />
          <div className="user-info-block ">
            <button type="button" className="is-fullwidth button is-link org-action-btn">
              Pause/suspend
            </button>
          </div>
          <div className="user-info-block ">
            <button type="button" className="is-fullwidth button is-danger org-action-btn">
              Delete account
            </button>
          </div>
        </section>
      </section>
    </>
  );
};

OverrideSlideOut.defaultProps = {
  partnerId: null
};

OverrideSlideOut.propTypes = {
  partnerId: PropTypes.string,
  onAdd: PropTypes.func.isRequired,
  online: PropTypes.bool.isRequired,
  closeSlideOut: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organization: PropTypes.instanceOf(Object).isRequired
};

export default OverrideSlideOut;
