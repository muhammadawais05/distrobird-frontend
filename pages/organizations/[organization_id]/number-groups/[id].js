import PropTypes from "prop-types";

import withUser from "../../../../containers/hocs/withUser";
import MainLayout from "../../../../components/layout/dashboard";
import SettingsSideBar from "../../../../containers/common/settingsSidebar";
import NumberGroupShow from "../../../../containers/numberGroups/show/index";

import settings from "../../../../components/css/settings";
import relayForms from "../../../../components/css/relay-forms";
import relayTables from "../../../../components/css/relay-tables";

const Component = ({ auth, online, organizationStat }) => {
  return (
    <MainLayout auth={auth} online={online} title="Number Groups">
      <SettingsSideBar auth={auth} online={online} />
      <NumberGroupShow auth={auth} online={online} organizationStat={organizationStat} />
      <style jsx>{relayTables}</style>
      <style jsx>{relayForms}</style>
      <style jsx>{settings}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  organizationStat: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
