import PropTypes from "prop-types";
import Skeleton from "react-loading-skeleton";

import Image from "../../image";
import { generateLogoUrl } from "../../../lib/object";

const logoUrl = generateLogoUrl();

const OnboardingWrapper = ({ children }) => {
  return (
    <div className="onboarding-content-flexed">
      <div className="onboarding-content-left">
        <Image alt="" className="onboarding-logo" width={60} src={logoUrl} />
        <Skeleton height={30} />

        <Skeleton height={30} />

        <div className="onboarding-main-illustration">
          <Skeleton height={420} width={420} />
        </div>
      </div>
      <div className="onboarding-content-right">{children}</div>
    </div>
  );
};

OnboardingWrapper.propTypes = {
  children: PropTypes.node.isRequired
};

export default OnboardingWrapper;
