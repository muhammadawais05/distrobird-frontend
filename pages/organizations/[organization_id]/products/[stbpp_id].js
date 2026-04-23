import PropTypes from "prop-types";

import withUser from "../../../../containers/hocs/withUser";
import MainLayout from "../../../../components/layout/dashboard";
import Product from "../../../../containers/productAndAddon/product/show";
import SettingsSidebar from "../../../../containers/common/settingsSidebar";

import reports from "../../../../components/css/reports";
import settings from "../../../../components/css/settings";
import relayForms from "../../../../components/css/relay-forms";
import relayTables from "../../../../components/css/relay-tables";

const Component = ({ auth, online }) => (
  <MainLayout auth={auth} title="Plans & Billings" online={online}>
    <SettingsSidebar auth={auth} online={online} />
    <Product auth={auth} online={online} />
    <style jsx>{relayTables}</style>
    <style jsx>{relayForms}</style>
    <style jsx>{reports}</style>
    <style jsx>{settings}</style>
  </MainLayout>
);

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
