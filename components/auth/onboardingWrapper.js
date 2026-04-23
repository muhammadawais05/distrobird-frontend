import PropTypes from "prop-types";

import Image from "../image";

const OnboardingWrapper = ({
  logoUrl,
  children,
  renderWelcome,
  onboardingImage,
  onboardingImgAlt,
  onboardingImgClassname,
  onboardingWrapperExtraClass
}) => {
  return (
    <div className="onboarding-content-flexed">
      <div className={`onboarding-content-left ${onboardingWrapperExtraClass}`}>
        <Image width={60} alt="logo" src={logoUrl} className="onboarding-logo" />
        {renderWelcome()}
        <div className="onboarding-main-illustration">
          <Image src={onboardingImage} alt={onboardingImgAlt} className={onboardingImgClassname} />
        </div>
      </div>
      <div className="onboarding-content-right t-spaced">{children}</div>
    </div>
  );
};

OnboardingWrapper.defaultProps = {
  onboardingWrapperExtraClass: ""
};

OnboardingWrapper.propTypes = {
  children: PropTypes.node.isRequired,
  logoUrl: PropTypes.string.isRequired,
  renderWelcome: PropTypes.func.isRequired,
  onboardingImage: PropTypes.string.isRequired,
  onboardingImgAlt: PropTypes.string.isRequired,
  onboardingWrapperExtraClass: PropTypes.string,
  onboardingImgClassname: PropTypes.string.isRequired
};

export default OnboardingWrapper;
