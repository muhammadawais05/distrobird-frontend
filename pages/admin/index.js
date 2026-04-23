import PropTypes from "prop-types";

import AdminDashboard from "../../containers/admin";
import withUser from "../../containers/hocs/withUser";
import MainLayout from "../../components/layout/dashboard";
import SettingsSidebar from "../../containers/common/settingsSidebar";

import Reports from "../../components/css/reports";
import Settings from "../../components/css/settings";
import RelayForms from "../../components/css/relay-forms";
import RelayTables from "../../components/css/relay-tables";

const Component = ({ auth, online }) => {
  return (
    <MainLayout auth={auth} title="Dashboard" online={online}>
      <SettingsSidebar auth={auth} online={online} />
      <AdminDashboard auth={auth} online={online} />
      <style jsx>{RelayTables}</style>
      <style jsx>{RelayForms}</style>
      <style jsx>{Reports}</style>
      <style jsx>{Settings}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
