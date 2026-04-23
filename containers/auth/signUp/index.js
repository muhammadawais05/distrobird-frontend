import PropTypes from "prop-types";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";

import Forms from "./forms";
import useAppName from "../../../components/hooks/useAppName";
import OnboardingWrapper from "../../../components/auth/onboardingWrapper";
import signupIllustrationImage from "../../../public/images/signup-illustration.png";

const SignUp = ({ online, logoUrl }) => {
  const router = useRouter();

  const appName = useAppName();

  // NOTE: Handle sign ups from Partner links or Partners trying to sign up. Saving to Local Storage because of Social Sign Ups that redirect
  // NOTE: And to persists across browsing sessions
  useEffect(() => {
    const partnerId = router.query.partner_id?.trim();
    const partnerToken = router.query.partner_token?.trim();
    if (partnerId) localStorage.setItem("PartnerId", partnerId);
    if (partnerToken) localStorage.setItem("PartnerToken", partnerToken);
  }, [router.query.partner_token, router.query.partner_id]);
  //

  const [onboardingImage, setOnboardingImage] = useState(signupIllustrationImage);

  const [onboardingImgClassname, setOnboardingImgClassname] = useState("onboarding-main-illustration");

  return (
    <OnboardingWrapper
      logoUrl={logoUrl}
      onboardingImgAlt=""
      onboardingImage={onboardingImage}
      onboardingImgClassname={onboardingImgClassname}
      renderWelcome={() => (
        <>
          <h1 className="onboarding-main-title">Welcome to {`${appName}`}</h1>
          <p className="onboarding-main-sub-title">
            Help each sales &amp; support person on your team produce at the output of 10 reps
          </p>
        </>
      )}
    >
      <Forms
        online={online}
        setOnboardingImage={setOnboardingImage}
        setOnboardingImgClassname={setOnboardingImgClassname}
      />
    </OnboardingWrapper>
  );
};

SignUp.propTypes = {
  online: PropTypes.bool.isRequired,
  logoUrl: PropTypes.string.isRequired
};

export default SignUp;
