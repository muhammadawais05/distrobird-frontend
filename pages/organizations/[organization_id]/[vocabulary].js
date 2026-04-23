import PropTypes from "prop-types";
import { useRouter } from "next/router";
import { useEffect } from "react";

import getPath from "../../../config/url";
import withUser from "../../../containers/hocs/withUser";
import PeopleIndex from "../../../containers/people/index";
import MainLayout from "../../../components/layout/dashboard";
import SideBar from "../../../containers/common/peopleSidebar";
import GroupsProvider from "../../../components/contexts/groups";
import SegmentsProvider from "../../../components/contexts/segments";
import SiteVisitProvider from "../../../components/contexts/siteVisitor";
import { getVocabPathName, orgVocab } from "../../../lib/resourceUtil/organization";

import relayForms from "../../../components/css/relay-forms";
import relayTables from "../../../components/css/relay-tables";

const Component = ({ auth, online, organizationStat }) => {
  const router = useRouter();
  const peoplePathName = getVocabPathName(auth, "contacts");

  useEffect(() => {
    if (
      peoplePathName &&
      router.query?.vocabulary &&
      auth.organization?.attributes?.slug &&
      router.query.vocabulary !== peoplePathName
    )
      router.replace(
        getPath("peoplePath", {
          vocabulary: peoplePathName,
          organization_id: auth.organization.attributes.slug
        }).as,
        undefined,
        { shallow: true }
      );
  }, [router, peoplePathName, auth.organization?.attributes?.slug]);

  return (
    <MainLayout auth={auth} title={auth.organization ? orgVocab(auth).contacts : "..."} online={online}>
      <GroupsProvider>
        <SegmentsProvider>
          <SiteVisitProvider>
            <SideBar auth={auth} online={online} organizationStat={organizationStat} />
            <PeopleIndex auth={auth} online={online} organizationStat={organizationStat} />
          </SiteVisitProvider>
        </SegmentsProvider>
      </GroupsProvider>
      <style jsx>{relayTables}</style>
      <style jsx>{relayForms}</style>
    </MainLayout>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withUser(Component);
