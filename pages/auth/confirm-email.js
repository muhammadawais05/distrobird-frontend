import PropTypes from "prop-types";

import withUser from "../../containers/hocs/withUser";
import ConfirmEmail from "../../containers/auth/confirmEmail";
import OnBoardingLayout from "../../components/layout/onboarding";

const Component = ({ auth, online }) => {
  return (
    <OnBoardingLayout>
      {(logoUrl) => (
        <ConfirmEmail auth={auth} online={online} logoUrl={logoUrl} />
      )}
    </OnBoardingLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
