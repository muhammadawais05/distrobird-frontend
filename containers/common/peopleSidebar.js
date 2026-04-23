import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useCallback } from "react";

import getPath from "../../config/url";
import { checkMemberCan } from "./can/member";
import { getGroups } from "../../actions/groups";
import { getSegments } from "../../actions/segments";
import AsyncSidebarBox from "../../components/sideBarBoxes/asyncSidebarBox";
import { useGroupsDispatchContext } from "../../components/contexts/groups";
import { useSegmentsDispatchContext } from "../../components/contexts/segments";
import RegularSidebarBox from "../../components/sideBarBoxes/regularSidebarBox";
import { orgVocab, getVocabPathName } from "../../lib/resourceUtil/organization";
import SiteVisitorSideBarBox from "../../components/sideBarBoxes/siteVisitorSideBarBox";
import CompanyHeaderSideBarBox from "../../components/sideBarBoxes/companyHeaderSidebarBox";
import { READ_GROUPS, READ_PEOPLE, READ_SEGMENTS, READ_SITE_VISITORS } from "../../config/ability/constants";

const VIEW_GROUPS_ACTIONS = [READ_GROUPS];
const VIEW_PEOPLE_ACTIONS = [READ_PEOPLE];
const VIEW_SEGMENTS_ACTIONS = [READ_SEGMENTS];
const VIEW_SITE_VISITORS_ACTIONS = [READ_SITE_VISITORS];

const EMPTY_STATE_LABELS = {
  group: "No groups created",
  segment: "No segments created"
};

const RenderSidebars = ({ auth, online, getGroups, getSegments, organizationStat }) => {
  const organizationId = auth.organization?.id;
  const groupsDispatch = useGroupsDispatchContext();
  const segmentsDispatch = useSegmentsDispatchContext();

  const baseUrls = useMemo(() => {
    if (!organizationId) return { segment: undefined, group: undefined };

    return {
      segment: getPath("segmentsPath", {
        organization_id: organizationId
      }).as,
      group: getPath("groupsPath", {
        organization_id: organizationId
      }).as
    };
  }, [organizationId]);

  const emptyState = useCallback((title = "") => {
    const label = EMPTY_STATE_LABELS[title] || "";
    return (
      <li className="sidebar-menu-item">
        <span>{label}</span>
      </li>
    );
  }, []);

  const setGroupCallbacks = useCallback(
    (payload) => {
      groupsDispatch({ payload, type: "SET_CALLBACKS" });
    },
    [groupsDispatch]
  );

  const setSegmentCallbacks = useCallback(
    (payload) => {
      segmentsDispatch({ payload, type: "SET_CALLBACKS" });
    },
    [segmentsDispatch]
  );

  const canViewPeople = auth.member ? checkMemberCan({ auth, actions: VIEW_PEOPLE_ACTIONS }) : true;
  const canViewGroups = auth.member ? checkMemberCan({ auth, actions: VIEW_GROUPS_ACTIONS }) : true;
  const canViewSegments = auth.member ? checkMemberCan({ auth, actions: VIEW_SEGMENTS_ACTIONS }) : true;
  const canViewSiteVisitors = auth.member ? checkMemberCan({ auth, actions: VIEW_SITE_VISITORS_ACTIONS }) : true;

  return (
    <nav className="sub-sidebar">
      {/** for subnav head */}
      <CompanyHeaderSideBarBox auth={auth} online={online} />

      <div className="menu-links-wrapper">
        {canViewPeople && (
          <RegularSidebarBox
            auth={auth}
            resourceItems={[
              {
                name: orgVocab(auth).contacts || "People",
                count: organizationStat.people_count === undefined ? null : organizationStat.people_count,
                ...getPath("peoplePath", {
                  organization_id: auth.organization?.attributes?.slug,
                  vocabulary: getVocabPathName(auth, "contacts")
                })
              }
            ]}
          />
        )}

        {canViewSiteVisitors && <SiteVisitorSideBarBox auth={auth} online={online} />}

        {canViewSegments && (
          <AsyncSidebarBox
            auth={auth}
            online={online}
            title="Segments"
            resourceName="segment"
            emptyState={emptyState}
            resourceNameColumn="name"
            pathname="showSegmentPath"
            baseUrl={baseUrls.segment}
            resourceLoader={getSegments}
            statCountColumn="segments_count"
            setCallbacks={setSegmentCallbacks}
            resourceCountColumn="people_count"
            organizationStat={organizationStat}
          />
        )}

        {canViewGroups && (
          <AsyncSidebarBox
            auth={auth}
            title="Groups"
            online={online}
            resourceName="group"
            emptyState={emptyState}
            pathname="showGroupPath"
            baseUrl={baseUrls.group}
            resourceNameColumn="name"
            resourceLoader={getGroups}
            statCountColumn="groups_count"
            setCallbacks={setGroupCallbacks}
            organizationStat={organizationStat}
            resourceCountColumn="group_people_count"
          />
        )}
      </div>
    </nav>
  );
};

RenderSidebars.propTypes = {
  online: PropTypes.bool.isRequired,
  getGroups: PropTypes.func.isRequired,
  getSegments: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getGroups, getSegments })(RenderSidebars);
