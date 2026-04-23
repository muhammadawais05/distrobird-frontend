import PropTypes from "prop-types";

import withUser from "../../../containers/hocs/withUser";
import MainLayout from "../../../components/layout/dashboard";
import PeopleSideBar from "../../../containers/common/peopleSidebar";
import SiteVisitorsHistory from "../../../containers/siteVisitors/history";

import reports from "../../../components/css/reports";
import relayForms from "../../../components/css/relay-forms";
import relayTables from "../../../components/css/relay-tables";
import GroupsProvider from "../../../components/contexts/groups";
import SegmentsProvider from "../../../components/contexts/segments";
import SiteVisitProvider from "../../../components/contexts/siteVisitor";

const Component = ({ auth, online, organizationStat }) => {
  return (
    <MainLayout auth={auth} title="Visit History" online={online}>
      <GroupsProvider>
        <SegmentsProvider>
          <SiteVisitProvider>
            <PeopleSideBar auth={auth} online={online} organizationStat={organizationStat} />
          </SiteVisitProvider>
        </SegmentsProvider>
      </GroupsProvider>
      <SiteVisitorsHistory online={online} auth={auth} />
      <style jsx>{relayTables}</style>
      <style jsx>{relayForms}</style>
      <style jsx>{reports}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
