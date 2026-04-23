import PropTypes from "prop-types";

import withUser from "../../../../containers/hocs/withUser";
import MainLayout from "../../../../components/layout/dashboard";
import ShowSiteWidget from "../../../../containers/siteWidgets/show/index";
import SettingsSidebar from "../../../../containers/common/settingsSidebar";

// todo remove rules?
import rules from "../../../../components/css/rules";
import settings from "../../../../components/css/settings";
import relayForms from "../../../../components/css/relay-forms";
import relayTables from "../../../../components/css/relay-tables";

const Component = ({ auth, online }) => {
  return (
    <MainLayout auth={auth} title="Site Widget Form" online={online}>
      <SettingsSidebar auth={auth} online={online} />
      <ShowSiteWidget auth={auth} online={online} />
      <style jsx>{relayTables}</style>
      <style jsx>{relayForms}</style>
      <style jsx>{settings}</style>
      <style jsx>{rules}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
