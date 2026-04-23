import PropTypes from "prop-types";

import withUser from "../../../../containers/hocs/withUser";
import MainLayout from "../../../../components/layout/dashboard";
import CallDispositionIndex from "../../../../containers/callDispositions";
import CallsSidebar from "../../../../containers/common/callsSidebar";

import settings from "../../../../components/css/settings";
import relayForms from "../../../../components/css/relay-forms";
import relayTables from "../../../../components/css/relay-tables";

const Component = ({ online, auth, organizationStat }) => {
  return (
    <MainLayout auth={auth} title="Disposition codes" online={online}>
      <CallsSidebar auth={auth} online={online} organizationStat={organizationStat} />
      <CallDispositionIndex auth={auth} online={online} organizationStat={organizationStat} />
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
