import PropTypes from "prop-types";

import withUser from "../../../../containers/hocs/withUser";
import MainLayout from "../../../../components/layout/dashboard";
// import ShowPartner from "../../../../containers/partners/partner/show";
import SettingsSidebar from "../../../../containers/common/settingsSidebar";

import Settings from "../../../../components/css/settings";
import RelayForms from "../../../../components/css/relay-forms";
import RelayTables from "../../../../components/css/relay-tables";

const Component = ({ auth, online }) => {
  return (
    <MainLayout auth={auth} title="Partners" online={online}>
      <SettingsSidebar auth={auth} online={online} />
      {/* <ShowPartner online={online} auth={auth} /> */}
      <style jsx>{RelayTables}</style>
      <style jsx>{RelayForms}</style>
      <style jsx>{Settings}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
