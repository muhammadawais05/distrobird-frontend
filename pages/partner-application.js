import PropTypes from "prop-types";

import useAppName from "../components/hooks/useAppName";
import OnBoardingLayout from "../components/layout/onboarding";
import Partners from "../containers/staticPages/partnersApplication";

const Component = ({ online }) => {
  const appName = useAppName();

  return (
    <OnBoardingLayout title={`Partners — ${appName}`}>
      {(logoUrl) => <Partners online={online} logoUrl={logoUrl} />}
    </OnBoardingLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired
};

export default Component;
