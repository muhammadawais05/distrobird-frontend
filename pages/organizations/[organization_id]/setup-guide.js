import PropTypes from "prop-types";

import SetupGuide from "../../../containers/setupGuide";
import withUser from "../../../containers/hocs/withUser";
import MainLayout from "../../../components/layout/dashboard";
import SettingsSidebar from "../../../containers/common/settingsSidebar";

import reports from "../../../components/css/reports";
import settings from "../../../components/css/settings";
import relayForms from "../../../components/css/relay-forms";
import relayTables from "../../../components/css/relay-tables";

const Component = ({ auth, online, organizationStat }) => {
  return (
    <MainLayout auth={auth} title="Setup guide" online={online}>
      <SettingsSidebar auth={auth} online={online} organizationStat={organizationStat} />
      <SetupGuide auth={auth} online={online} organizationStat={organizationStat} />
      <style jsx>{reports}</style>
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
