import PropTypes from "prop-types";

import NumberIndex from "../../../../containers/numbers";
import withUser from "../../../../containers/hocs/withUser";
import MainLayout from "../../../../components/layout/dashboard";
import SettingsSideBar from "../../../../containers/common/settingsSidebar";

import settings from "../../../../components/css/settings";
import relayForms from "../../../../components/css/relay-forms";
import relayTables from "../../../../components/css/relay-tables";

const Component = ({ auth, online, organizationStat }) => {
  return (
    <MainLayout auth={auth} online={online} title="Numbers">
      <SettingsSideBar
        auth={auth}
        online={online}
        organizationStat={organizationStat}
      />
      <NumberIndex
        auth={auth}
        online={online}
        organizationStat={organizationStat}
      />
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
