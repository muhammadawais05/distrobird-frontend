import PropTypes from "prop-types";
import Image from "../../components/image";

import welcomeImage from "../../public/images/wlcm.png";
import confettiImage from "../../public/images/confetti.gif";

const Component = ({ auth, closeModal }) => {
  const name = auth?.user?.attributes?.name;
  const isTargetOrg = auth.organization.attributes.is_target_org;

  return (
    <div className="welcome-modal-body">
      <section className="onboarding-illustrator-wrapper">
        <Image src={welcomeImage} className="onboarding-image" alt="" />
        <Image src={confettiImage} className="confetti-img" alt="" />
      </section>
      <section className="onboarding-text-wrapper">
        <div className="text-content">
          <h5 className="onboarding-header left">Welcome, {name ? name.split(" ")[0] : ""}</h5>
          <p className="onboarding-info">
            Our mission is to make your sales team wildly productive by unifying your sales tech stack in one place.
          </p>
          <p className="onboarding-info">
            Run sequences, set up an inbound or outbound call center, collaborate with inside sales reps in a shared
            inbox, chat with site visitors, track form submissions, and more.
          </p>
        </div>
        <footer className="relay-modal-footer">
          {isTargetOrg && (
            <a
              target="_blank"
              rel="noreferrer noopener"
              href="https://calendly.com/distrobird/demo"
              className="button is-outlined"
            >
              Join a demo
            </a>
          )}
          <button onClick={closeModal} type="button" className="button is-dark">
            <b>Play with Distrobird</b>
          </button>
        </footer>
      </section>
    </div>
  );
};

Component.propTypes = {
  closeModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Component;
