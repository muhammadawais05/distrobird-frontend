import PropTypes from "prop-types";

import settings from "../../../components/css/settings";
import withUser from "../../../containers/hocs/withUser";
import relayForms from "../../../components/css/relay-forms";
import MainLayout from "../../../components/layout/dashboard";
import relayTables from "../../../components/css/relay-tables";
import SettingsSidebar from "../../../containers/common/settingsSidebar";
import AcceptPayments from "../../../containers/organizations/organization/acceptPayments";

const Component = ({ auth, online }) => (
  <MainLayout auth={auth} title="Settings" online={online}>
    <SettingsSidebar auth={auth} online={online} />
    <AcceptPayments online={online} auth={auth} />
    <style jsx>{relayTables}</style>
    <style jsx>{relayForms}</style>
    <style jsx>{settings}</style>
  </MainLayout>
);

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
