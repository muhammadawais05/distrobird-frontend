import PropTypes from "prop-types";
import { Field } from "react-final-form";

import Image from "../../../components/image";
import TextArea from "../../../components/inputs/textarea";
import onboardingCancelSubImage from "../../../public/images/onboarding-cancel-sub.svg";

const Stage3 = ({
  form,
  values,
  online,
  submitting,
  cancelSubscription,
  hasValidationErrors,
  platformSubscription,
  closeCancellationModal
}) => {
  return (
    <div className="welcome-modal-body">
      <section className="onboarding-illustrator-wrapper">
        <Image alt="" className="onboarding-image shorter" src={onboardingCancelSubImage} />
      </section>
      <section className="onboarding-text-wrapper">
        <div className="text-content form-body">
          <div className="input-group">
            <h5 className="onboarding-header">{"We've got a juicy offer for you"}</h5>
          </div>
          {platformSubscription.attributes.redeemed_retention_coupon ? (
            <p className="onboarding-info">
              Being a highly esteemed customer that you are, we have a limited time offer for you. Contact our retention
              team to redeem the our offer.
            </p>
          ) : (
            <>
              <p className="onboarding-info">
                Being a highly esteemed customer that you are, we have a limited time offer of <b>50% off</b> your plan
                for the next <b>three (3) months</b>.
              </p>
              <p className="onboarding-info">
                Or contact our retention team. We are happy to help you continue your subscription.
              </p>
            </>
          )}

          <div className="input-group">
            <div className="static-input-group slide-down">
              {!platformSubscription.attributes.redeemed_retention_coupon && (
                <button
                  disabled={!online || submitting}
                  onClick={() => {
                    form.change("type", "for_redeem_retention_coupon");
                    cancelSubscription();
                  }}
                  className="input-sub-group is-fullwidth button is-link"
                >
                  Redeem offer
                </button>
              )}
              {values.type === "for_contact_retention_team" ? (
                <>
                  <div className="input-group">
                    <Field
                      name="message"
                      component={TextArea}
                      className="input-textarea"
                      placeholder="Type a message"
                    />
                  </div>
                  <button
                    onClick={cancelSubscription}
                    className="is-fullwidth button is-outlined"
                    disabled={!online || submitting || hasValidationErrors}
                  >
                    Send
                  </button>
                </>
              ) : (
                <button
                  disabled={submitting}
                  className="is-fullwidth button is-outlined"
                  onClick={() => form.change("type", "for_contact_retention_team")}
                >
                  Contact retention team
                </button>
              )}
            </div>
          </div>
        </div>
        <footer className="relay-modal-footer">
          <button disabled={submitting} className="button is-link" onClick={closeCancellationModal}>
            Keep my subscription
          </button>
          <button
            onClick={() => {
              if (values.type !== "for_contact_retention_team") {
                cancelSubscription();
              }
            }}
            className="button is-outlined"
            disabled={!online || submitting || values.type === "for_contact_retention_team"}
          >
            Cancel my subscription
          </button>
        </footer>
      </section>
    </div>
  );
};

Stage3.propTypes = {
  online: PropTypes.bool.isRequired,
  submitting: PropTypes.bool.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  cancelSubscription: PropTypes.func.isRequired,
  closeCancellationModal: PropTypes.func.isRequired,
  hasValidationErrors: PropTypes.bool.isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  platformSubscription: PropTypes.instanceOf(Object).isRequired
};

export default Stage3;
