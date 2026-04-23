import PropTypes from "prop-types";

import PartnerRequest from "./partnerRequest";
import useAppName from "../../../components/hooks/useAppName";
import OnboardingWrapper from "../../../components/auth/onboardingWrapper";
import onboardingPartnerImage from "../../../public/images/onboarding-partner.png";

const Partners = ({ online, logoUrl }) => {
  const appName = useAppName();

  return (
    <OnboardingWrapper
      logoUrl={logoUrl}
      onboardingImgAlt=""
      onboardingImage={onboardingPartnerImage}
      onboardingImgClassname="onboarding-main-illustration partner"
      renderWelcome={() => <h1 className="onboarding-main-title">Apply to be a {`${appName}`} partner today</h1>}
    >
      <div className="onboarding-content-wrapper">
        <div className="onboarding-content-form-card">
          <h3 className="no-sub">Complete your registration</h3>
          <PartnerRequest online={online} />
        </div>
      </div>
    </OnboardingWrapper>
  );
};

Partners.propTypes = {
  online: PropTypes.bool.isRequired,
  logoUrl: PropTypes.string.isRequired
};

export default Partners;
