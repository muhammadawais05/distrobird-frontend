import PropTypes from "prop-types";

import withUser from "../../../../containers/hocs/withUser";
import MainLayout from "../../../../components/layout/dashboard";
import ImportHistoryIndex from "../../../../containers/dataUploads";
import SettingsSidebar from "../../../../containers/common/settingsSidebar";

import settings from "../../../../components/css/settings";
import relayForms from "../../../../components/css/relay-forms";
import relayTables from "../../../../components/css/relay-tables";

const Component = ({ online, auth, organizationStat }) => {
  return (
    <MainLayout auth={auth} online={online} title="Import History">
      <SettingsSidebar
        auth={auth}
        online={online}
        organizationStat={organizationStat}
      />
      <ImportHistoryIndex online={online} auth={auth} />
      <style jsx>{relayTables}</style>
      <style jsx>{relayForms}</style>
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
