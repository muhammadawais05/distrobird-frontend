import PropTypes from "prop-types";

import withUser from "../../containers/hocs/withUser";
import ResetPassword from "../../containers/auth/resetPassword";
import OnBoardingLayout from "../../components/layout/onboarding";

const Component = ({ auth, online }) => {
  return (
    <OnBoardingLayout>
      {logoUrl => (
        <ResetPassword auth={auth} online={online} logoUrl={logoUrl} />
      )}
    </OnBoardingLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
