import PropTypes from "prop-types";
import { connect } from "react-redux";
import { withRouter } from "next/router";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import Header from "./header";
import MemberInfoTab from "./info";
import NumbersTab from "./numbers";
import getPath from "../../../config/url";
import OfficeHours from "../../officeHours";
import CallSettings from "../../callSettings";
import MessagingChannelsTab from "./messagingChannels";
import DistroTabs from "../../../components/distroTabs";
import { checkMemberCan } from "../../common/can/member";
import showMember from "../../../actions/members/showMember";
import { useWithSWR } from "../../../components/swr/withSWR";
import FeatureUpgradeTrigger1 from "../../../components/payment/featureUpgradeTrigger1";
import { EDIT_OFFICE_HOURS, EDIT_CALL_SETTINGS } from "../../../config/ability/constants";

const OFFICE_HOUR_ACTIONS = [EDIT_OFFICE_HOURS];
const CALL_SETTINGS_ACTIONS = [EDIT_CALL_SETTINGS];
const HEADER_ACTIONS_NODE_ID = "add-numbers-to-member";

const Member = ({ auth, router, online, showMember }) => {
  const {
    query: { id: memberId }
  } = router;

  const tabIndexSetter = useRef();
  const [currentTab, setCurrentTab] = useState();

  const baseUrl = useMemo(() => {
    if (auth.organization && memberId) {
      return getPath("showMemberPath", {
        id: memberId,
        organization_id: auth.organization.id
      }).as;
    }
    return undefined;
  }, [auth.organization, memberId]);

  const { data } = useWithSWR({ auth, online, baseUrl, fetcher: showMember });

  const tabsObject = useMemo(() => {
    const obj = {
      "messaging-channel": 0,
      "call-settings": 1,
      "office-hours": 2,
      "phone-numbers": 3
    };
    if (memberId && memberId === `${auth.member?.id}`) {
      obj["member-info"] = 4;
    }
    return obj;
  }, [auth.member?.id, memberId]);

  const setTabIndexSetter = useCallback((fn) => {
    tabIndexSetter.current = fn;
  }, []);

  const hasOfficeHourLicense = checkMemberCan({
    auth,
    record: "member",
    permissionType: "license",
    actions: OFFICE_HOUR_ACTIONS
  });

  const hasCallSettingsLicense = checkMemberCan({
    auth,
    permissionType: "license",
    actions: CALL_SETTINGS_ACTIONS
  });

  useEffect(() => {
    if (currentTab === "member-info" && memberId && memberId !== `${auth.member?.id}`) {
      tabIndexSetter.current(tabsObject["messaging-channel"]);
    }
  }, [memberId, tabsObject, currentTab, auth.member?.id]);

  const onTabSelect = useCallback((tab) => {
    setCurrentTab(tab);
  }, []);

  const renderMemberSettings = useCallback(() => {
    return <MemberInfoTab auth={auth} online={online} memberId={memberId} />;
  }, [auth, memberId, online]);

  const renderMessagingChannels = useCallback(() => {
    return <MessagingChannelsTab auth={auth} online={online} memberId={memberId} />;
  }, [auth, memberId, online]);

  const renderOfficeHourUpgradeTrigger = useCallback(
    () => (
      <FeatureUpgradeTrigger1
        permissionValue
        tooltipClassName="right"
        featureKey="member_office_hours"
        permissionKey="set_member_office_hours"
        title="Upgrade to set team member office hours"
      />
    ),
    []
  );

  const renderOfficeHours = useCallback(() => {
    return (
      <OfficeHours
        auth={auth}
        canViewWorkable
        online={online}
        workableType="member"
        workableId={memberId}
        hasLicense={hasOfficeHourLicense}
        renderUpgradeTrigger={renderOfficeHourUpgradeTrigger}
      />
    );
  }, [auth, hasOfficeHourLicense, memberId, online, renderOfficeHourUpgradeTrigger]);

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

  const renderCallSettings = useCallback(() => {
    return (
      <CallSettings
        auth={auth}
        online={online}
        canViewCallable
        callableType="member"
        callableId={memberId}
        hasLicense={hasCallSettingsLicense}
        renderUpgradeTrigger={renderCallSettingsUpgradeTrigger}
      />
    );
  }, [auth, hasCallSettingsLicense, memberId, online, renderCallSettingsUpgradeTrigger]);

  const renderOfficeHoursTitle = useCallback(() => {
    return <a>Office hours</a>;
  }, []);

  const renderCallSettingsTitle = useCallback(() => {
    return <a>Call Settings</a>;
  }, []);

  const renderPhoneNumbers = useCallback(() => {
    return (
      <NumbersTab
        auth={auth}
        online={online}
        assignable={data?.member?.[memberId]}
        headerActionsNodeId={HEADER_ACTIONS_NODE_ID}
      />
    );
  }, [auth, data?.member, memberId, online]);

  const getTabs = useCallback(() => {
    const tabsArr = [
      {
        tabIndex: 0,
        disabled: false,
        title: <a>Messaging channels</a>,
        panel: renderMessagingChannels()
      },
      {
        tabIndex: 1,
        panel: renderCallSettings(),
        title: renderCallSettingsTitle()
      },
      {
        tabIndex: 2,
        panel: renderOfficeHours(),
        title: renderOfficeHoursTitle()
      },
      {
        tabIndex: 3,
        disabled: false,
        title: <a>Phone numbers</a>,
        panel: renderPhoneNumbers()
      }
    ];
    if (memberId && memberId === `${auth.member?.id}`) {
      tabsArr.push({
        tabIndex: 4,
        disabled: false,
        title: <a>Your information</a>,
        panel: renderMemberSettings()
      });
    }
    return tabsArr;
  }, [
    memberId,
    auth.member?.id,
    renderOfficeHours,
    renderCallSettings,
    renderPhoneNumbers,
    renderMemberSettings,
    renderOfficeHoursTitle,
    renderCallSettingsTitle,
    renderMessagingChannels
  ]);

  const [tabs, setTabs] = useState(() => getTabs());

  useEffect(() => {
    setTabs(getTabs);
  }, [getTabs]);

  return (
    <section className="dashboard-wrapper">
      <Header auth={auth} online={online} headerActionsNodeId={HEADER_ACTIONS_NODE_ID} />
      <section className="dashboard-body">
        <DistroTabs
          tabs={tabs}
          tabsObject={tabsObject}
          pathName="showMemberPath"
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
  );
};

Member.propTypes = {
  online: PropTypes.bool.isRequired,
  showMember: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  router: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { showMember })(withRouter(Member));
