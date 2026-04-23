import PropTypes from "prop-types";
import { useMemo, useState } from "react";

import Forms from "./forms";
import useAppName from "../../../components/hooks/useAppName";
import useIsClient from "../../../components/hooks/useIsClient";
import OnboardingWrapper from "../../../components/auth/onboardingWrapper";
import signupIllustrationImage from "../../../public/images/signup-illustration.png";

// NOTE: only present when redirecting. see withUser.js
const getRedirectOrgId = () => {
  const val = sessionStorage.getItem("RedirectInfo");
  return {
    organization_slug: val ? JSON.parse(val).organization_slug : undefined
  };
};

const SignIn = ({ online, logoUrl }) => {
  const appName = useAppName();

  const isClient = useIsClient();

  const params = useMemo(() => (isClient ? getRedirectOrgId() : {}), [isClient]);

  const [formType, setFormType] = useState("signIn");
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
          <h1 className="onboarding-main-title">
            {formType === "signIn" ? `Welcome to ${appName}` : "Two-factor authentication"}
          </h1>
          {formType === "signIn" && (
            <p className="onboarding-main-sub-title">
              We've put together the right tools to help you get the job done.
            </p>
          )}
        </>
      )}
    >
      <Forms
        online={online}
        params={params}
        formType={formType}
        setFormType={setFormType}
        setOnboardingImage={setOnboardingImage}
        setOnboardingImgClassname={setOnboardingImgClassname}
      />
    </OnboardingWrapper>
  );
};

SignIn.propTypes = {
  online: PropTypes.bool.isRequired,
  logoUrl: PropTypes.string.isRequired
};

export default SignIn;
