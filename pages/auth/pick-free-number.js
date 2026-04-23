import PropTypes from "prop-types";

import withUser from "../../containers/hocs/withUser";
import OnBoardingLayout from "../../components/layout/onboarding";
import ChoosePhoneNumber from "../../containers/auth/choosePhoneNumber";

const Component = ({ auth, online, organizationStat }) => {
  return (
    <OnBoardingLayout>
      {(logoUrl) => (
        <ChoosePhoneNumber auth={auth} online={online} logoUrl={logoUrl} organizationStat={organizationStat} />
      )}
    </OnBoardingLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
