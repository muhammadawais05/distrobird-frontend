import PropTypes from "prop-types";

import Coupons from "../../containers/coupons";
import withUser from "../../containers/hocs/withUser";
import MainLayout from "../../components/layout/dashboard";
import SettingsSidebar from "../../containers/common/settingsSidebar";

import Reports from "../../components/css/reports";
import Settings from "../../components/css/settings";
import RelayForms from "../../components/css/relay-forms";
import RelayTables from "../../components/css/relay-tables";

const Component = ({ auth, online }) => {
  return (
    <MainLayout auth={auth} title="Coupons" online={online}>
      <SettingsSidebar auth={auth} online={online} />
      <Coupons auth={auth} online={online} />
      <style jsx>{RelayTables}</style>
      <style jsx>{RelayForms}</style>
      <style jsx>{Settings}</style>
      <style jsx>{Reports}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
