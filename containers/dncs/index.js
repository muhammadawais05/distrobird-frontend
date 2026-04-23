import PropTypes from "prop-types";
import { useState, useMemo, useEffect, useCallback } from "react";

import Header from "./header";
import DncList from "./dncsList";
import Domains from "./domainsList";
import BlockList from "./blocksList";
import DistroTabs from "../../components/distroTabs";
import { checkMemberCan } from "../common/can/member";
import { USE_DNC, READ_DNCS, CREATE_DNCS, UNBLOCK_CONTACTS } from "../../config/ability/constants";

const HEADER_ACTIONS_NODE_ID = "headerActionsNode";
const tabsObject = { "dnc-list": 0, domains: 1, "block-list": 2 };

const Dnc = ({ auth, online, organizationStat }) => {
  const [currentTab, setCurrentTab] = useState();

  const canReadDncs = useMemo(
    () =>
      checkMemberCan({
        auth,
        actions: [READ_DNCS]
      }),
    [auth]
  );

  const canCreateDncs = useMemo(
    () =>
      checkMemberCan({
        auth,
        actions: [CREATE_DNCS]
      }),
    [auth]
  );

  const canUnblockContacts = useMemo(
    () =>
      checkMemberCan({
        auth,
        actions: [UNBLOCK_CONTACTS]
      }),
    [auth]
  );

  const hasDncLicence = useMemo(
    () =>
      checkMemberCan({
        auth,
        actions: [USE_DNC],
        permissionType: "license"
      }),
    [auth]
  );

  const onTabSelect = useCallback((tab) => {
    setCurrentTab(tab);
  }, []);

  const getTabs = useCallback(() => {
    return [
      {
        tabIndex: 0,
        disabled: false,
        title: <a>Email & phone number</a>,
        panel: (
          <DncList
            auth={auth}
            online={online}
            canReadDncs={canReadDncs}
            hasDncLicence={hasDncLicence}
            canCreateDncs={canCreateDncs}
            organizationStat={organizationStat}
            canUnblockContacts={canUnblockContacts}
            headerActionsNodeId={HEADER_ACTIONS_NODE_ID}
          />
        )
      },
      {
        tabIndex: 1,
        disabled: false,
        title: <a>Domains</a>,
        panel: (
          <Domains
            auth={auth}
            online={online}
            canReadDncs={canReadDncs}
            hasDncLicence={hasDncLicence}
            canCreateDncs={canCreateDncs}
            organizationStat={organizationStat}
            canUnblockContacts={canUnblockContacts}
            headerActionsNodeId={HEADER_ACTIONS_NODE_ID}
          />
        )
      },
      {
        tabIndex: 2,
        disabled: false,
        title: <a>Block list</a>,
        panel: (
          <BlockList
            auth={auth}
            online={online}
            canReadDncs={canReadDncs}
            canCreateDncs={canCreateDncs}
            organizationStat={organizationStat}
            canUnblockContacts={canUnblockContacts}
            headerActionsNodeId={HEADER_ACTIONS_NODE_ID}
          />
        )
      }
    ];
  }, [auth, online, canReadDncs, canCreateDncs, hasDncLicence, organizationStat, canUnblockContacts]);

  const [tabs, setTabs] = useState(() => getTabs());

  useEffect(() => {
    setTabs(getTabs);
  }, [getTabs]);

  return (
    <section className="dashboard-wrapper">
      <Header auth={auth} online={online} actionsNodeId={HEADER_ACTIONS_NODE_ID} />
      <section className="dashboard-body">
        <DistroTabs
          tabs={tabs}
          pathName="dncPath"
          tabsObject={tabsObject}
          onTabSelect={onTabSelect}
          selectedTabClassName="active"
          tabClassName="custom-tab-item"
          tabListClassName="custom-tabs"
          tabsClassName="tab-content-wrapper dnc-list is-opened"
          tabListWrapperClassName="custom-tab-container bt-space top-sp"
        />
      </section>
    </section>
  );
};

Dnc.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Dnc;
