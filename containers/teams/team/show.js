import PropTypes from "prop-types";
import { connect } from "react-redux";
import { withRouter } from "next/router";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import TeamHeader from "./header";
import {
  tabsObject,
  VIEW_ACTIONS,
  getShowPageTabs,
  OFFICE_HOUR_ACTIONS,
  CALL_SETTINGS_ACTIONS
} from "../../../lib/resourceUtil/teams";
import getPath from "../../../config/url";
import OfficeHours from "../../officeHours";
import CallSettings from "../../callSettings";
import DistroModal from "../../../components/modal";
import showTeam from "../../../actions/teams/showTeam";
import BreadCrumb from "../../../components/breadCrumb";
import DistroTabs from "../../../components/distroTabs";
import { checkMemberCan } from "../../common/can/member";
import AddMembersModal from "../../teamMembers/createModal";
import AssignableIndex from "../../numbers/assignableIndex";
import { useWithSWR } from "../../../components/swr/withSWR";
import MessagingChannel from "../../common/messagingChannel";
import FeatureUpgradeTrigger1 from "../../../components/payment/featureUpgradeTrigger1";

const HEADER_ACTIONS_NODE_ID = "add-numbers-to-team";

const Team = ({ auth, router, online, showTeam, organizationStat }) => {
  const tabIndexSetter = useRef();

  const [currentTab, setCurrentTab] = useState();
  const [showAddMemberModal, setShowAddMemberModal] = useState(false);

  const baseUrl = useMemo(() => {
    if (auth.organization && router.query.id) {
      return getPath("teamPath", {
        id: router.query.id,
        organization_id: auth.organization.id
      }).as;
    }
    return undefined;
  }, [auth.organization, router.query.id]);

  const setTabIndexSetter = useCallback((fn) => {
    tabIndexSetter.current = fn;
  }, []);

  const canViewTeam = checkMemberCan({ auth, actions: VIEW_ACTIONS });

  const hasCallSettingsLicense = checkMemberCan({
    auth,
    permissionType: "license",
    actions: CALL_SETTINGS_ACTIONS
  });

  const hasOfficeHourLicense = checkMemberCan({
    auth,
    record: "team",
    permissionType: "license",
    actions: OFFICE_HOUR_ACTIONS
  });

  const fetchOn = useCallback(() => {
    if (canViewTeam && baseUrl) return true;

    throw new Error("incomplete parameters");
  }, [baseUrl, canViewTeam]);

  const { data } = useWithSWR({
    auth,
    online,
    fetchOn,
    baseUrl,
    fetcher: showTeam
  });

  const team = Object.values(data?.team || {})[0];

  const onTabSelect = useCallback((tab) => {
    setCurrentTab(tab);
  }, []);

  const handleAddMember = useCallback(() => {
    setShowAddMemberModal(!showAddMemberModal);
  }, [showAddMemberModal]);

  const renderOfficeHourUpgradeTrigger = useCallback(
    () => (
      <FeatureUpgradeTrigger1
        permissionValue
        tooltipClassName="right"
        featureKey="member_office_hours"
        permissionKey="set_member_office_hours"
        title="Upgrade to set member office hours"
      />
    ),
    []
  );

  const renderCallSettingsUpgradeTrigger = useCallback(
    () => (
      <FeatureUpgradeTrigger1
        permissionValue
        containerClassName="top"
        featureKey="purchased_voice"
        permissionKey="purchased_voice"
        title="Upgrade to modify call settings and more"
      />
    ),
    []
  );

  const renderOfficeHoursTitle = useCallback(() => {
    return <a>Office hours</a>;
  }, []);

  const renderCallSettingsTitle = useCallback(() => {
    return <a>Call Settings</a>;
  }, []);

  const renderAddMembersModal = useCallback(() => {
    return (
      <DistroModal open={showAddMemberModal} closeModal={handleAddMember} modalClass="relay-modal">
        <AddMembersModal auth={auth} team={team} online={online} onCloseModal={handleAddMember} />
      </DistroModal>
    );
  }, [showAddMemberModal, handleAddMember, auth, team, online]);

  const renderPhoneNumbers = useCallback(() => {
    return (
      <AssignableIndex
        auth={auth}
        online={online}
        assignable={team}
        assignableType="team"
        canViewAssignable={canViewTeam}
        isDefault={team?.attributes?.default}
        headerActionsNodeId={HEADER_ACTIONS_NODE_ID}
      />
    );
  }, [auth, canViewTeam, online, team]);

  const renderCallSettings = useCallback(() => {
    return (
      <CallSettings
        auth={auth}
        online={online}
        callableType="team"
        callableId={router.query.id}
        canViewCallable={canViewTeam}
        hasLicense={hasCallSettingsLicense}
        renderUpgradeTrigger={renderCallSettingsUpgradeTrigger}
      />
    );
  }, [auth, canViewTeam, hasCallSettingsLicense, online, renderCallSettingsUpgradeTrigger, router.query.id]);

  const renderMessagingChannel = useCallback(() => {
    return (
      <MessagingChannel
        auth={auth}
        online={online}
        assignable={team}
        assignableType="team"
        isDefault={team?.attributes?.default}
      />
    );
  }, [auth, online, team]);

  const renderOfficeHours = useCallback(() => {
    return (
      <OfficeHours
        auth={auth}
        online={online}
        workableType="team"
        workableId={router.query.id}
        canViewWorkable={canViewTeam}
        hasLicense={hasOfficeHourLicense}
        renderUpgradeTrigger={renderOfficeHourUpgradeTrigger}
      />
    );
  }, [auth, canViewTeam, online, router.query.id, hasOfficeHourLicense, renderOfficeHourUpgradeTrigger]);

  const crumbs = useMemo(() => {
    if (!team || !auth.organization?.attributes?.slug) return undefined;

    return [
      [
        "Teams",
        `${
          getPath("teamsPath", {
            organization_id: auth.organization.attributes.slug
          }).as
        }`
      ],
      [team.attributes.name]
    ];
  }, [auth.organization?.attributes?.slug, team]);

  const getTabs = useCallback(
    () =>
      getShowPageTabs({
        renderOfficeHours,
        renderCallSettings,
        renderPhoneNumbers,
        renderMessagingChannel,
        renderOfficeHoursTitle,
        renderCallSettingsTitle
      }),
    [
      renderOfficeHours,
      renderCallSettings,
      renderPhoneNumbers,
      renderMessagingChannel,
      renderOfficeHoursTitle,
      renderCallSettingsTitle
    ]
  );

  const [tabs, setTabs] = useState(() => getTabs());

  useEffect(() => {
    setTabs(getTabs);
  }, [getTabs]);

  return (
    <>
      {renderAddMembersModal()}
      <section className="dashboard-wrapper">
        <TeamHeader
          auth={auth}
          team={team}
          online={online}
          handleAddMember={handleAddMember}
          organizationStat={organizationStat}
          headerActionsNodeId={HEADER_ACTIONS_NODE_ID}
        />
        <section className="dashboard-body">
          <div className="table-options-wrapper">
            <BreadCrumb crumbs={crumbs} />
          </div>
          <DistroTabs
            tabs={tabs}
            pathName="teamPath"
            tabsObject={tabsObject}
            onTabSelect={onTabSelect}
            selectedTabClassName="active"
            tabClassName="custom-tab-item"
            tabListClassName="custom-tabs"
            setTabIndexSetter={setTabIndexSetter}
            tabListWrapperClassName="custom-tab-container top-sp"
            tabsClassName="settings tab-content-wrapper is-opened"
          />
        </section>
      </section>
    </>
  );
};

Team.propTypes = {
  online: PropTypes.bool.isRequired,
  showTeam: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  router: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { showTeam })(withRouter(Team));
