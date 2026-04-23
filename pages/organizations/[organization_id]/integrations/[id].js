import PropTypes from "prop-types";

import withUser from "../../../../containers/hocs/withUser";
import MainLayout from "../../../../components/layout/dashboard";
import Integration from "../../../../containers/integrations/show";
import CallsSidebar from "../../../../containers/common/callsSidebar";

import relayForms from "../../../../components/css/relay-forms";
import relayTables from "../../../../components/css/relay-tables";
import integrationsStyles from "../../../../components/css/integrations";

const Component = ({ auth, online, organizationStat }) => {
  return (
    <MainLayout auth={auth} title="Integrations" online={online}>
      <CallsSidebar
        auth={auth}
        online={online}
        organizationStat={organizationStat}
      />
      <Integration auth={auth} online={online} />
      <style jsx>{relayTables}</style>
      <style jsx>{relayForms}</style>
      <style jsx>{integrationsStyles}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
