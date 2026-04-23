import PropTypes from "prop-types";

import InboxIndex from "../../../../containers/inbox";
import withUser from "../../../../containers/hocs/withUser";
import MainLayout from "../../../../components/layout/dashboard";

import relayForms from "../../../../components/css/relay-forms";
import relayTables from "../../../../components/css/relay-tables";
import messagingDashboard from "../../../../components/css/messaging-dashboard";

const Component = ({ auth, online }) => {
  return (
    <MainLayout auth={auth} title="Inbox" online={online} extraClasses="is-gapless">
      <InboxIndex auth={auth} online={online} />
      <style jsx>{relayTables}</style>
      <style jsx>{relayForms}</style>
      <style jsx>{messagingDashboard}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
