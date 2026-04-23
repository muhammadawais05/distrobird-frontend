import PropTypes from "prop-types";

import Image from "../../../components/image";
import { formatTableDate } from "../../../lib/dateUtil";
import onboardingCancelSubImage from "../../../public/images/onboarding-cancel-sub.svg";

const Stage1 = ({ product, nextStage, platformSubscription, closeCancellationModal }) => {
  return (
    <div className="welcome-modal-body">
      <section className="onboarding-illustrator-wrapper">
        <Image alt="" className="onboarding-image shorter" src={onboardingCancelSubImage} />
      </section>
      <section className="onboarding-text-wrapper">
        <div className="text-content form-body">
          <div className="input-group">
            <h5 className="onboarding-header">{"We're so sad to see you go"}</h5>
            <p className="onboarding-form-subheader">
              {"You actually don't? "}
              <a onClick={closeCancellationModal}>Keep my subscription</a>
            </p>
          </div>
          <p className="onboarding-info">
            {`Please note that access to ${product.attributes.name} will terminate at the `}
            <b>
              end of the current billing cycle,{" "}
              {formatTableDate(platformSubscription.attributes.data.current_period_end)}.
            </b>{" "}
            By cancelling your subscription you would be missing out on:
          </p>
          <p className="onboarding-info">
            <b>1.</b> All 9 additional shared inboxes{" "}
          </p>
          <p className="onboarding-info">
            <b>2.</b> Access to integrations{" "}
          </p>
          <p className="onboarding-info">
            <b>3.</b> Unlimited templates and macros{" "}
          </p>
          <p className="onboarding-info">
            <b>4.</b> Office hours by teams{" "}
          </p>
        </div>
        <footer className="relay-modal-footer">
          <button type="button" className="button is-link" onClick={closeCancellationModal}>
            Keep my subscription
          </button>
          <button type="button" onClick={nextStage} className="button is-outlined">
            Continue
          </button>
        </footer>
      </section>
    </div>
  );
};

Stage1.propTypes = {
  nextStage: PropTypes.func.isRequired,
  product: PropTypes.instanceOf(Object).isRequired,
  closeCancellationModal: PropTypes.func.isRequired,
  platformSubscription: PropTypes.instanceOf(Object).isRequired
};

export default Stage1;
