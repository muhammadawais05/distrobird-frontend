import PropTypes from "prop-types";

import withUser from "../../../../containers/hocs/withUser";
import MainLayout from "../../../../components/layout/dashboard";
import MergeVariableIndex from "../../../../containers/mergeVariables";
import SettingsSideBar from "../../../../containers/common/settingsSidebar";

import settings from "../../../../components/css/settings";
import relayForms from "../../../../components/css/relay-forms";
import relayTables from "../../../../components/css/relay-tables";

const Component = ({ auth, online }) => {
  return (
    <MainLayout auth={auth} online={online} title="Merge Variables">
      <SettingsSideBar auth={auth} online={online} />
      <MergeVariableIndex auth={auth} online={online} />
      <style jsx>{settings}</style>
      <style jsx>{relayForms}</style>
      <style jsx>{relayTables}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
