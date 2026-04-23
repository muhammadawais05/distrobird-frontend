import PropTypes from "prop-types";

import withUser from "../../../../../../containers/hocs/withUser";
import MainLayout from "../../../../../../components/layout/dashboard";

import reports from "../../../../../../components/css/reports";
import relayForms from "../../../../../../components/css/relay-forms";
import relayTables from "../../../../../../components/css/relay-tables";
import CampaignReports from "../../../../../../containers/reports/campaigns/calls";
import AutomationSidebar from "../../../../../../containers/common/automationSidebar";

// TODO: MAYBE REMOVE THIS

const Component = ({ auth, online, organizationStat }) => {
  return (
    <MainLayout auth={auth} title="Campaign Reports" online={online}>
      <AutomationSidebar
        auth={auth}
        type="call"
        online={online}
        organizationStat={organizationStat}
      />
      <CampaignReports auth={auth} type="call" online={online} />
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
