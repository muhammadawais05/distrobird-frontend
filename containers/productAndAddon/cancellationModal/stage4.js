import PropTypes from "prop-types";

import Image from "../../../components/image";
import { formatTableDate } from "../../../lib/dateUtil";
import onboardingStepFourImage from "../../../public/images/onboarding-step-four.svg";

const Stage4 = ({ values, product, platformSubscription, closeCancellationModal }) => {
  return (
    <>
      <div className="relay-modal-body form-body">
        <Image
          src={onboardingStepFourImage}
          className="campaign-summary-illustration"
          alt="subscription cancelation illustration"
        />
        <h6 className="relay-modal-head">
          {values.type === "for_contact_retention_team"
            ? "Thank you for reaching out"
            : values.type === "for_redeem_retention_coupon"
            ? ""
            : "Your subscription will be cancelled"}
        </h6>
        <p className="relay-modal-info">
          {values.type === "for_contact_retention_team" ? (
            "Our retention team will respond to you very soon."
          ) : values.type === "for_redeem_retention_coupon" ? (
            <>
              You have received a <b>50% discount</b> on your subscription for the next <b>three (3) months</b>.
            </>
          ) : (
            <>
              {"We've sent you a confirmation email and all access to "}
              <b>{product.attributes.name}</b>
              {" features will be withdrawn effective "}
              <b>{formatTableDate(platformSubscription.attributes.data.current_period_end)}</b>
            </>
          )}
        </p>
      </div>
      <footer className="relay-modal-footer">
        <button type="button" className="button is-link" onClick={closeCancellationModal}>
          Continue
        </button>
      </footer>
    </>
  );
};

Stage4.propTypes = {
  values: PropTypes.instanceOf(Object).isRequired,
  product: PropTypes.instanceOf(Object).isRequired,
  closeCancellationModal: PropTypes.func.isRequired,
  platformSubscription: PropTypes.instanceOf(Object).isRequired
};

export default Stage4;
