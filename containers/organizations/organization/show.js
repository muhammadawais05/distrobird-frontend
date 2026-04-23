import { useRef, useMemo, useState, useEffect, useCallback } from "react";
import PropTypes from "prop-types";
import { connect } from "react-redux";

import OrgInfo from "./info";
import Header from "./header";
import Statuses from "./statuses";
import Vocabulary from "./vocabulary";
import getPath from "../../../config/url";
import DataValidation from "./dataValidation";
import DistroTabs from "../../../components/distroTabs";
import { checkMemberCan } from "../../common/can/member";
import { useWithSWR } from "../../../components/swr/withSWR";
import { DISABLE_ALL_REVALIDATION } from "../../../config/swr";
import { EDIT_ORGANIZATION } from "../../../config/ability/constants";
import showOrganization from "../../../actions/organizations/showOrganization";

const tabsObject = {
  information: 0,
  "offline-statuses": 1,
  "contact-data-validation": 2,
  vocabulary: 3
};

const EDIT_ACTIONS = [EDIT_ORGANIZATION];

const Organization = ({ auth, online, showOrganization }) => {
  const canEditOrganization = checkMemberCan({ auth, actions: EDIT_ACTIONS });

  const mutate = useRef();
  const mutateResource = useRef();
  const params = useRef({ type: "for_settings" });

  const [currentTab, setCurrentTab] = useState();

  const baseUrl = useMemo(() => {
    if (currentTab && auth.organization && canEditOrganization && currentTab !== "offline-statuses") {
      return getPath("showOrganizationPath", {
        organization_id: auth.organization.id
      }).route;
    }
    return undefined;
  }, [auth.organization, canEditOrganization, currentTab]);

  const setCallbacks = useCallback(({ mutateData, mutateDataResource }) => {
    mutate.current = mutateData;
    mutateResource.current = mutateDataResource;
  }, []);

  const { clear, data: organizationData } = useWithSWR({
    auth,
    online,
    baseUrl,
    setCallbacks,
    params: params.current,
    fetcher: showOrganization,
    config: DISABLE_ALL_REVALIDATION
  });

  useEffect(() => {
    return () => {
      clear();
    };
  }, [clear]);

  const onTabSelect = useCallback((tab) => {
    setCurrentTab(tab);
  }, []);

  const renderOrgSettings = useCallback(() => {
    return (
      <OrgInfo
        auth={auth}
        online={online}
        mutate={mutate.current}
        organizationData={organizationData}
        mutateResource={mutateResource.current}
      />
    );
  }, [auth, online, organizationData]);

  const renderOfflineStatuses = useCallback(() => {
    return <Statuses auth={auth} online={online} />;
  }, [auth, online]);

  const renderDataValidation = useCallback(() => {
    return <DataValidation auth={auth} online={online} mutate={mutate.current} organizationData={organizationData} />;
  }, [auth, online, organizationData]);

  const renderVocabulary = useCallback(() => {
    return <Vocabulary auth={auth} online={online} mutate={mutate.current} organizationData={organizationData} />;
  }, [auth, online, organizationData]);

  const getTabs = useCallback(() => {
    return [
      {
        tabIndex: 0,
        disabled: false,
        title: <a>Basic info</a>,
        panel: renderOrgSettings()
      },
      {
        tabIndex: 1,
        disabled: false,
        title: <a>Offline statuses</a>,
        panel: renderOfflineStatuses()
      },
      {
        tabIndex: 2,
        disabled: false,
        panel: renderDataValidation(),
        title: <a>Contact validation & enrichment</a>
      },
      {
        tabIndex: 3,
        disabled: false,
        title: <a>Account's Vocabulary</a>,
        panel: renderVocabulary()
      }
    ];
  }, [renderVocabulary, renderOrgSettings, renderDataValidation, renderOfflineStatuses]);

  const [tabs, setTabs] = useState(() => getTabs());

  useEffect(() => {
    setTabs(getTabs);
  }, [getTabs]);

  return (
    <section className="dashboard-wrapper">
      <Header auth={auth} online={online} />
      <section className="dashboard-body">
        <DistroTabs
          tabs={tabs}
          tabsObject={tabsObject}
          onTabSelect={onTabSelect}
          selectedTabClassName="active"
          tabClassName="custom-tab-item"
          tabListClassName="custom-tabs"
          pathName="showOrganizationPath"
          tabListWrapperClassName="custom-tab-container top-sp"
          tabsClassName="settings tab-content-wrapper is-opened"
        />
      </section>
    </section>
  );
};

Organization.propTypes = {
  online: PropTypes.bool.isRequired,
  showOrganization: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { showOrganization })(Organization);
