import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRouter } from "next/router";
import { useMemo, useState, useEffect, useCallback } from "react";

import Header from "./header";
import ChatWidget from "./chatWidget";
import getPath from "../../../config/url";
import CodeSnippet from "./codeSnippet/index";
import BreadCrumb from "../../../components/breadCrumb";
import DistroTabs from "../../../components/distroTabs";
import { checkMemberCan } from "../../common/can/member";
import FormSubmissionConfig from "./formSubmissionConfig";
import { useWithSWR } from "../../../components/swr/withSWR";
import LocalSlideOut from "../../../components/slideOut/localSlideOut";
import showSiteWidget from "../../../actions/siteWidgets/showSiteWidget";
import updateSiteWidget from "../../../actions/siteWidgets/updateSiteWidget";
import { EDIT_SITE_WIDGETS, READ_SITE_WIDGETS } from "../../../config/ability/constants";

const READ_ACTIONS = [READ_SITE_WIDGETS];
const EDIT_ACTIONS = [EDIT_SITE_WIDGETS];

const HEADER_ACTIONS_NODE_ID = "headerActionsNode";

const Empty = () => <></>;

// TODO: CLEAN THIS UP..CHECK PEOPLE
const initialSlideoutData = {
  component: <Empty />,
  extraClasses: []
};

const tabsObject = {
  "code-snippet": 0,
  "form-submissions": 1,
  "sms-call-chat": 2
};

const SiteWidgetForm = ({ data, auth, mutate, online, siteWidgetId, updateSiteWidget }) => {
  const siteWidget = Object.values(data?.site_widget || {})[0];

  const [currentTab, setCurrentTab] = useState();
  const [currentSlideOut, setCurrentSlideOut] = useState("");
  const [slideoutData, setSlideOutData] = useState(initialSlideoutData);

  const canEdit = useMemo(() => checkMemberCan({ auth, actions: EDIT_ACTIONS }), [auth]);

  const onTabSelect = useCallback((tab) => {
    setCurrentTab(tab);
  }, []);

  const getTabs = useCallback(() => {
    return [
      {
        tabIndex: 0,
        disabled: false,
        title: <a>Code snippet</a>,
        panel: (
          <CodeSnippet
            auth={auth}
            online={online}
            mutate={mutate}
            canEdit={canEdit}
            siteWidget={siteWidget}
            siteWidgetId={siteWidgetId}
            updateSiteWidget={updateSiteWidget}
            actionsNodeId={HEADER_ACTIONS_NODE_ID}
          />
        )
      },
      {
        tabIndex: 1,
        disabled: false,
        title: <a>Form submissions</a>,
        panel: (
          <FormSubmissionConfig
            auth={auth}
            online={online}
            mutate={mutate}
            canEdit={canEdit}
            siteWidgetId={siteWidgetId}
            setSlideOutData={setSlideOutData}
            currentSlideOut={currentSlideOut}
            setCurrentSlideOut={setCurrentSlideOut}
            siteWidgetUrl={siteWidget?.attributes?.website_url}
            enabled={siteWidget?.attributes?.form_submission_enabled}
          />
        )
      },
      {
        tabIndex: 2,
        disabled: false,
        title: <a>SMS & Call chat</a>,
        panel: <ChatWidget data={data} auth={auth} online={online} mutate={mutate} />
      }
    ];
  }, [data, auth, online, mutate, canEdit, siteWidget, siteWidgetId, currentSlideOut, updateSiteWidget]);

  const [tabs, setTabs] = useState(() => getTabs());

  useEffect(() => {
    setTabs(getTabs);
  }, [getTabs]);

  useEffect(() => {
    if (!canEdit || (slideoutData.component && !currentSlideOut)) {
      setCurrentSlideOut("");
      setSlideOutData(initialSlideoutData);
    }
  }, [slideoutData, currentSlideOut, canEdit]);

  const crumbs = useMemo(() => {
    if (!auth.organization?.attributes?.slug) return undefined;

    return [
      [
        "Widgets",
        `${
          getPath("siteWidgetIndexPath", {
            organization_id: auth.organization.attributes.slug
          }).as
        }`
      ],
      [siteWidget?.attributes.name]
    ];
  }, [auth.organization?.attributes.slug, siteWidget?.attributes.name]);

  return (
    <>
      <LocalSlideOut open={!!currentSlideOut} extraClasses={slideoutData.extraClasses}>
        {slideoutData.component}
      </LocalSlideOut>

      <section className="dashboard-wrapper">
        <Header
          auth={auth}
          online={online}
          title={siteWidget?.attributes?.name}
          actionsNodeId={HEADER_ACTIONS_NODE_ID}
        />
        <section className="dashboard-body">
          <div className="table-options-wrapper">
            <BreadCrumb crumbs={crumbs} />
          </div>
          <DistroTabs
            tabs={tabs}
            tabsObject={tabsObject}
            onTabSelect={onTabSelect}
            selectedTabClassName="active"
            pathName="siteWidgetIndexPath"
            tabClassName="custom-tab-item"
            tabListClassName="custom-tabs"
            tabsClassName="team-settings tab-content-wrapper is-opened"
            tabListWrapperClassName="custom-tab-container bt-space top-sp"
          />
        </section>
      </section>
    </>
  );
};

SiteWidgetForm.defaultProps = {
  mutate: undefined,
  siteWidgetId: undefined
};

SiteWidgetForm.propTypes = {
  mutate: PropTypes.func,
  siteWidgetId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  updateSiteWidget: PropTypes.func.isRequired,
  data: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

function ShowSiteWidget({ auth, online, asyncValidate, showSiteWidget, updateSiteWidget }) {
  const router = useRouter();
  const { id } = router.query;

  const baseUrl = useMemo(() => {
    if (id && auth.organization?.id) {
      return getPath("showSiteWidgetPath", {
        id,
        organization_id: auth.organization.id
      }).route;
    }
    return "";
  }, [auth, id]);

  const fetchOn = () => {
    if (checkMemberCan({ auth, actions: READ_ACTIONS })) return true;

    throw new Error("cannot view site widgets");
  };

  const { data, mutateData } = useWithSWR({
    auth,
    online,
    fetchOn,
    baseUrl,
    fetcher: showSiteWidget
  });

  return (
    <SiteWidgetForm
      data={data}
      auth={auth}
      online={online}
      siteWidgetId={id}
      mutate={mutateData}
      asyncValidate={asyncValidate}
      updateSiteWidget={updateSiteWidget}
    />
  );
}

ShowSiteWidget.propTypes = {
  online: PropTypes.bool.isRequired,
  showSiteWidget: PropTypes.func.isRequired,
  updateSiteWidget: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  showSiteWidget,
  updateSiteWidget
})(ShowSiteWidget);
