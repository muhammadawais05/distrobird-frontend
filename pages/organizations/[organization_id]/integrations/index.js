import PropTypes from "prop-types";

import withUser from "../../../../containers/hocs/withUser";
import MainLayout from "../../../../components/layout/dashboard";
import IntegrationIndex from "../../../../containers/integrations";
import SettingsSidebar from "../../../../containers/common/settingsSidebar";

import relayForms from "../../../../components/css/relay-forms";
import relayTables from "../../../../components/css/relay-tables";
import integrationStyles from "../../../../components/css/integrations";

const Component = ({ auth, online, organizationStat }) => {
  return (
    <MainLayout auth={auth} title="Integrations" online={online}>
      <SettingsSidebar auth={auth} online={online} organizationStat={organizationStat} />
      <IntegrationIndex auth={auth} online={online} />
      <style jsx>{relayTables}</style>
      <style jsx>{relayForms}</style>
      <style jsx>{integrationStyles}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
