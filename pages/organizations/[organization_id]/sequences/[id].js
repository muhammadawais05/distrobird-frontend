import PropTypes from "prop-types";

import withUser from "../../../../containers/hocs/withUser";
import Sequence from "../../../../containers/sequences/show";
import MainLayout from "../../../../components/layout/dashboard";
import AutomationSidebar from "../../../../containers/common/automationSidebar";

import ruleStyles from "../../../../components/css/rules";
import settings from "../../../../components/css/settings";
import campaigns from "../../../../components/css/campaigns";
import relayForms from "../../../../components/css/relay-forms";
import relayTables from "../../../../components/css/relay-tables";
import reports from "../../../../components/css/reports";

const Component = ({ online, auth, organizationStat }) => {
  return (
    <MainLayout auth={auth} title="Sequence" online={online}>
      <AutomationSidebar auth={auth} online={online} organizationStat={organizationStat} />
      <Sequence online={online} auth={auth} />
      <style jsx>{relayTables}</style>
      <style jsx>{relayForms}</style>
      <style jsx>{reports}</style>
      <style jsx>{campaigns}</style>
      <style jsx>{ruleStyles}</style>
      <style jsx>{settings}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
