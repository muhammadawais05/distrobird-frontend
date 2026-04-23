import PropTypes from "prop-types";

import withUser from "../../../../containers/hocs/withUser";
import MainLayout from "../../../../components/layout/dashboard";
import CallsSidebar from "../../../../containers/common/callsSidebar";
import OutboundCalls from "../../../../containers/calls/outBoundCalls";

import reports from "../../../../components/css/reports";
import settings from "../../../../components/css/settings";
import relayForms from "../../../../components/css/relay-forms";
import relayTables from "../../../../components/css/relay-tables";

const Component = ({ auth, online, organizationStat }) => {
  return (
    <MainLayout auth={auth} online={online} title="Outbound Calls">
      <CallsSidebar auth={auth} online={online} organizationStat={organizationStat} />
      <OutboundCalls auth={auth} online={online} organizationStat={organizationStat} />
      <style jsx>{relayTables}</style>
      <style jsx>{relayForms}</style>
      <style jsx>{settings}</style>
      <style jsx>{reports}</style>
    </MainLayout>
  );
};

Component.defaultProps = {
  auth: undefined
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object),
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
