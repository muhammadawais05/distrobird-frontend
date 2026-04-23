import PropTypes from "prop-types";

import withUser from "../../../../containers/hocs/withUser";
import CallReports from "../../../../containers/reports/calls";
import MainLayout from "../../../../components/layout/dashboard";
import CallsSidebar from "../../../../containers/common/callsSidebar";

import reports from "../../../../components/css/reports";
import relayForms from "../../../../components/css/relay-forms";
import relayTables from "../../../../components/css/relay-tables";

const Component = ({ auth, online, organizationStat }) => {
  return (
    <MainLayout auth={auth} title="Calls Reports" online={online}>
      <CallsSidebar auth={auth} online={online} organizationStat={organizationStat} />
      <CallReports auth={auth} online={online} />
      <style jsx>{relayTables}</style>
      <style jsx>{relayForms}</style>
      <style jsx>{reports}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
