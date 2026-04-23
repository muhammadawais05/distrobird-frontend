import PropTypes from "prop-types";

import Dnc from "../../../containers/dncs";
import withUser from "../../../containers/hocs/withUser";
import MainLayout from "../../../components/layout/dashboard";
import SettingsSidebar from "../../../containers/common/settingsSidebar";

import Settings from "../../../components/css/settings";
import RelayForms from "../../../components/css/relay-forms";
import RelayTables from "../../../components/css/relay-tables";

const Component = ({ auth, online, organizationStat }) => {
  return (
    <MainLayout auth={auth} title="DNC Settings" online={online}>
      <SettingsSidebar auth={auth} online={online} organizationStat={organizationStat} />
      <Dnc auth={auth} online={online} organizationStat={organizationStat} />
      <style jsx>{RelayTables}</style>
      <style jsx>{RelayForms}</style>
      <style jsx>{Settings}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
