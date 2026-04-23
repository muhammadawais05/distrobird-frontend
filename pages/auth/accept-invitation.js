import PropTypes from "prop-types";

import OnBoardingLayout from "../../components/layout/onboarding";
import AcceptInvitation from "../../containers/auth/acceptInvitation";

const Component = ({ online }) => {
  return <OnBoardingLayout>{(logoUrl) => <AcceptInvitation online={online} logoUrl={logoUrl} />}</OnBoardingLayout>;
};

Component.propTypes = { online: PropTypes.bool.isRequired };

export default Component;
