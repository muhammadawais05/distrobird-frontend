import PropTypes from "prop-types";

import withUser from "../../containers/hocs/withUser";
import ConnectEmail from "../../containers/auth/connectEmail";
import OnBoardingLayout from "../../components/layout/onboarding";

const Component = ({ auth, online }) => (
  <OnBoardingLayout>{(logoUrl) => <ConnectEmail auth={auth} online={online} logoUrl={logoUrl} />}</OnBoardingLayout>
);

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
