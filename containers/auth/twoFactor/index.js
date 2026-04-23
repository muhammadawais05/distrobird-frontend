import PropTypes from "prop-types";
import { useState, useEffect } from "react";

import OtpForm from "./otpForm";
import BackupForm from "./backupForm";

const TwoFactor = ({ online, params, onSignedIn, setOnboardingImage, setOnboardingImgClassname }) => {
  const [formType, setFormType] = useState("twofactor");

  useEffect(() => {
    setOnboardingImgClassname("onboarding-main-illustration twofa");
  }, [setOnboardingImgClassname]);

  return (
    <>
      {formType === "twofactor" ? (
        <OtpForm
          online={online}
          params={params}
          setFormType={setFormType}
          afterConfirm={onSignedIn}
          setOnboardingImage={setOnboardingImage}
          setOnboardingImgClassname={setOnboardingImgClassname}
        />
      ) : (
        <BackupForm
          online={online}
          params={params}
          setFormType={setFormType}
          afterConfirm={onSignedIn}
          setOnboardingImage={setOnboardingImage}
          setOnboardingImgClassname={setOnboardingImgClassname}
        />
      )}
    </>
  );
};

TwoFactor.propTypes = {
  online: PropTypes.bool.isRequired,
  onSignedIn: PropTypes.func.isRequired,
  setOnboardingImage: PropTypes.func.isRequired,
  params: PropTypes.instanceOf(Object).isRequired,
  setOnboardingImgClassname: PropTypes.func.isRequired
};

export default TwoFactor;
