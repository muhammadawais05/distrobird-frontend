import PropTypes from "prop-types";
import { connect } from "react-redux";
import { withRouter } from "next/router";
import { useMemo, useState, useEffect, useCallback } from "react";

import Header from "./header";
import Builder from "./builder";
import Audience from "./audience";
import getPath from "../../../config/url";
import showRule from "../../../actions/rules/showRule";
import DistroTabs from "../../../components/distroTabs";
import BreadCrumb from "../../../components/breadCrumb";
import { checkMemberCan } from "../../common/can/member";
import { useWithSWR } from "../../../components/swr/withSWR";
import { DISABLE_ALL_REVALIDATION } from "../../../config/swr";
import { READ_WORKFLOWS, EDIT_WORKFLOWS } from "../../../config/ability/constants";

const READ_ACTIONS = [READ_WORKFLOWS];
const EDIT_ACTIONS = [EDIT_WORKFLOWS];
const ATTR_SELECTOR_NODE_ID = "ATTR_SELECTOR_NODE_ID";

const tabsObject = { "rule-builder": 0, audience: 1 };

const WorkflowShow = ({
  auth,
  online,
  showRule,
  router: {
    query: { id }
  },
  organizationStat
}) => {
  const canRead = checkMemberCan({ auth, actions: READ_ACTIONS });
  const canEdit = checkMemberCan({ auth, actions: EDIT_ACTIONS });

  const fetchOn = useCallback(() => {
    if (canRead && auth.organization?.id && id) return true;

    throw new Error("cannot view workflow");
  }, [auth.organization?.id, canRead, id]);

  const baseUrl = useMemo(() => {
    if (auth.organization?.id && id) {
      return getPath("showWorkflowPath", {
        id,
        organization_id: auth.organization.id
      }).route;
    }
    return "";
  }, [auth.organization?.id]);

  const { data, mutateData, isValidating } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetchOn,
    fetcher: showRule,
    config: DISABLE_ALL_REVALIDATION // todo decide on this after we figure out from Bogdan if rule builder reacts to all props
  });

  const rule = data?.rule ? Object.values(data.rule)[0] : undefined;

  const getTabs = useCallback(() => {
    return [
      {
        tabIndex: 0,
        disabled: false,
        title: <a>Rule builder</a>,
        panel: (
          <Builder
            auth={auth}
            ruleData={data}
            online={online}
            canEdit={canEdit}
            loading={isValidating}
            mutateRule={mutateData}
          />
        )
      },
      {
        tabIndex: 1,
        disabled: false,
        title: <a>Audience</a>,
        panel: (
          <Audience
            auth={auth}
            rule={rule}
            online={online}
            canRead={canRead}
            organizationStat={organizationStat}
            attrSelectorNodeId={ATTR_SELECTOR_NODE_ID}
          />
        )
      }
    ];
  }, [auth, data, online, canEdit, isValidating, mutateData, rule, canRead, organizationStat]);

  const [tabs, setTabs] = useState(() => getTabs());

  useEffect(() => {
    setTabs(getTabs);
  }, [getTabs]);

  const crumbs = useMemo(() => {
    if (!rule || !auth.organization?.attributes?.slug) return undefined;

    return [
      [
        "Automation",
        `${
          getPath("automationsPath", {
            organization_id: auth.organization.attributes.slug
          }).as
        }`
      ],
      [
        "Workflows",
        `${
          getPath("automationsPath", {
            organization_id: auth.organization.attributes.slug
          }).as
        }#tab=workflow`
      ],
      [rule.attributes.name]
    ];
  }, [auth.organization?.attributes?.slug, rule]);

  return (
    <section className="dashboard-wrapper">
      <Header auth={auth} rule={rule} online={online} canEdit={canEdit} onRuleAdd={mutateData} />
      <section className="dashboard-body">
        <div className="table-options-wrapper">
          <BreadCrumb crumbs={crumbs} />
        </div>
        <DistroTabs
          tabs={tabs}
          tabsObject={tabsObject}
          pathName="showWorkflowPath"
          selectedTabClassName="active"
          tabClassName="custom-tab-item"
          tabListClassName="custom-tabs"
          postTabListNodeId={ATTR_SELECTOR_NODE_ID}
          tabsClassName="tab-content-wrapper scrollable is-opened page-fix"
          tabListWrapperClassName="custom-tab-container bt-space custom-tabs top-sp"
        />
      </section>
    </section>
  );
};

WorkflowShow.propTypes = {
  online: PropTypes.bool.isRequired,
  showRule: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  router: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withRouter(connect(null, { showRule })(WorkflowShow));
