import PropTypes from "prop-types";

import withUser from "../../containers/hocs/withUser";
import InviteMembers from "../../containers/auth/inviteMembers";
import OnBoardingLayout from "../../components/layout/onboarding";

const Component = ({ auth, online, organizationStat }) => {
  return (
    <OnBoardingLayout>
      {(logoUrl) => <InviteMembers auth={auth} online={online} logoUrl={logoUrl} organizationStat={organizationStat} />}
    </OnBoardingLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
