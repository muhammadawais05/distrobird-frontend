import PropTypes from "prop-types";

import SignUp from "../../containers/auth/signUp";
import withUser from "../../containers/hocs/withUser";
import OnBoardingLayout from "../../components/layout/onboarding";

const Component = ({ online }) => {
  return <OnBoardingLayout>{(logoUrl) => <SignUp online={online} logoUrl={logoUrl} />}</OnBoardingLayout>;
};

Component.propTypes = {
  online: PropTypes.bool.isRequired
};

export default withUser(Component);
