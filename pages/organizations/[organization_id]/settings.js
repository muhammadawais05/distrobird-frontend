import PropTypes from "prop-types";

import withUser from "../../../containers/hocs/withUser";
import MainLayout from "../../../components/layout/dashboard";
import SettingsSidebar from "../../../containers/common/settingsSidebar";
import ShowOrganization from "../../../containers/organizations/organization/show";

import settings from "../../../components/css/settings";
import relayForms from "../../../components/css/relay-forms";
import relayTables from "../../../components/css/relay-tables";

const Component = ({ online, auth }) => {
  return (
    <MainLayout auth={auth} online={online} title="Org Settings">
      <SettingsSidebar auth={auth} online={online} />
      <ShowOrganization online={online} auth={auth} />
      <style jsx>{relayTables}</style>
      <style jsx>{relayForms}</style>
      <style jsx>{settings}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
