import PropTypes from "prop-types";

import withUser from "../../../../containers/hocs/withUser";
import SegmentShow from "../../../../containers/segments/show";
import MainLayout from "../../../../components/layout/dashboard";
import SideBar from "../../../../containers/common/peopleSidebar";
import GroupsProvider from "../../../../components/contexts/groups";
import SegmentsProvider from "../../../../components/contexts/segments";

import relayForms from "../../../../components/css/relay-forms";
import relayTables from "../../../../components/css/relay-tables";
import SiteVisitProvider from "../../../../components/contexts/siteVisitor";

const Component = ({ auth, online, organizationStat }) => {
  return (
    <MainLayout auth={auth} title="Segments" online={online}>
      <GroupsProvider>
        <SegmentsProvider>
          <SiteVisitProvider>
            <SideBar auth={auth} online={online} organizationStat={organizationStat} />
            <SegmentShow auth={auth} online={online} />
          </SiteVisitProvider>
        </SegmentsProvider>
      </GroupsProvider>
      <style jsx>{relayForms}</style>
      <style jsx>{relayTables}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
