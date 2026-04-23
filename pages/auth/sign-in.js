import PropTypes from "prop-types";

import SignIn from "../../containers/auth/signIn";
import withUser from "../../containers/hocs/withUser";
import OnBoardingLayout from "../../components/layout/onboarding";

const Component = ({ online }) => {
  return <OnBoardingLayout>{(logoUrl) => <SignIn online={online} logoUrl={logoUrl} />}</OnBoardingLayout>;
};

Component.propTypes = {
  online: PropTypes.bool.isRequired
};

export default withUser(Component);
