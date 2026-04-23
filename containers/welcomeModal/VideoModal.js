import PropTypes from "prop-types";
import { useState, useCallback, useEffect } from "react";

import Image from "../../components/image";
import useAppName from "../../components/hooks/useAppName";
import confettiImage from "../../public/images/confetti.svg";
import manAvatarImage from "../../public/images/man-avatar.png";
import confettiGifImage from "../../public/images/confetti.gif";
import chevronLeftBlackImage from "../../public/images/chevron-left-black.svg";

const WelcomeVideo = ({ auth, setModal }) => {
  const appName = useAppName();

  const [visible, setVisible] = useState(true);
  const [showPopup, setShowPopup] = useState(true);
  const [minimizePopup, setMinimizePopup] = useState(false);

  const isTargetOrg = auth.organization.attributes.is_target_org;

  const handlePopup = useCallback(() => {
    setShowPopup((state) => !state);
  }, []);

  const handleMinimizePopup = useCallback(() => {
    setMinimizePopup((state) => !state);
  }, []);

  useEffect(() => {
    setTimeout(() => {
      setVisible(false);
    }, 4000);
  });

  return (
    <>
      <header className="relay-modal-header">
        <div className="close-button centered" onClick={() => setModal("actionsModal")}>
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" width={24} height={24}>
            <path
              fill="#000000"
              d="M 13.4099 11.9999 L 17.7099 7.70994 C 17.8982 7.52164 18.004 7.26624 18.004 6.99994 C 18.004 6.73364 17.8982 6.47825 17.7099 6.28994 C 17.5216 6.10164 17.2662 5.99585 16.9999 5.99585 C 16.7336 5.99585 16.4782 6.10164 16.2899 6.28994 L 11.9999 10.5899 L 7.70994 6.28994 C 7.52164 6.10164 7.26624 5.99585 6.99994 5.99585 C 6.73364 5.99585 6.47824 6.10164 6.28994 6.28994 C 6.10164 6.47825 5.99585 6.73364 5.99585 6.99994 C 5.99585 7.26624 6.10164 7.52164 6.28994 7.70994 L 10.5899 11.9999 L 6.28994 16.2899 C 6.19621 16.3829 6.12182 16.4935 6.07105 16.6154 C 6.02028 16.7372 5.99414 16.8679 5.99414 16.9999 C 5.99414 17.132 6.02028 17.2627 6.07105 17.3845 C 6.12182 17.5064 6.19621 17.617 6.28994 17.7099 C 6.3829 17.8037 6.4935 17.8781 6.61536 17.9288 C 6.73722 17.9796 6.86793 18.0057 6.99994 18.0057 C 7.13195 18.0057 7.26266 17.9796 7.38452 17.9288 C 7.50638 17.8781 7.61698 17.8037 7.70994 17.7099 L 11.9999 13.4099 L 16.2899 17.7099 C 16.3829 17.8037 16.4935 17.8781 16.6154 17.9288 C 16.7372 17.9796 16.8679 18.0057 16.9999 18.0057 C 17.132 18.0057 17.2627 17.9796 17.3845 17.9288 C 17.5064 17.8781 17.617 17.8037 17.7099 17.7099 C 17.8037 17.617 17.8781 17.5064 17.9288 17.3845 C 17.9796 17.2627 18.0057 17.132 18.0057 16.9999 C 18.0057 16.8679 17.9796 16.7372 17.9288 16.6154 C 17.8781 16.4935 17.8037 16.3829 17.7099 16.2899 L 13.4099 11.9999 Z"
            />
          </svg>
        </div>
      </header>

      <div className="relay-modal-body video-body">
        <div className="relay-modal-video-container">
          <iframe
            allowFullScreen
            frameBorder={0}
            style={{
              width: "100%",
              height: "600px",
              borderRadius: "6px",
              position: "relative"
            }}
            title="YouTube video player"
            src="https://www.youtube.com/embed/iQQVoN43fnI"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          />
        </div>

        {showPopup && (
          <div className={`relay-modal-popup ${minimizePopup ? "minimized" : ""}`}>
            <div className="close-button" onClick={handlePopup} />
            <div className="minimize-button" onClick={handleMinimizePopup} />
            {visible && <Image src={confettiGifImage} className="confetti-display" alt="" />}

            {minimizePopup && (
              <div className="maximize-button" onClick={handleMinimizePopup}>
                <Image alt="" className="arr-dwn" src={chevronLeftBlackImage} />
              </div>
            )}
            <Image src={manAvatarImage} className="relay-modal-popup-avatar" alt="representative" />
            <h4 className="relay-modal-popup-title">
              Welcome to the nest &nbsp;
              <Image src={confettiImage} alt="confetti" />
            </h4>
            <p className="relay-modal-popup-text">
              See how {`${appName}`} helps your team manage sales, &amp; customer support communication in one place
            </p>
            {isTargetOrg && (
              <>
                <p className="relay-modal-popup-text">
                  Click below to schedule a personalized demo with a member of our team
                </p>
                <a
                  target="_blank"
                  rel="noreferrer noopener"
                  href="https://calendly.com/distrobird/demo"
                  className="button is-link is-dark is-rounded"
                >
                  Schedule demo
                </a>
                <a onClick={handlePopup}>Watch video instead</a>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
};

WelcomeVideo.propTypes = {
  setModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default WelcomeVideo;
