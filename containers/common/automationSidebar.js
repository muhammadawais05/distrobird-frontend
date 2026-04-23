import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useCallback } from "react";

import getPath from "../../config/url";
import { checkMemberCan } from "./can/member";
import { stringifyUrlAndParams } from "../../lib/object";
import { useWithSWR } from "../../components/swr/withSWR";
import getSequenceStats from "../../actions/sequences/getSequenceStats";
import { READ_SEQUENCES, READ_WORKFLOWS } from "../../config/ability/constants";
import RegularSideBarBox from "../../components/sideBarBoxes/regularSidebarBox";
import CompanyHeaderSideBarBox from "../../components/sideBarBoxes/companyHeaderSidebarBox";

const AutomationSidebar = ({
  auth,
  online,
  getSequenceStats,
  organizationStat: { sequences_count: sequencesCount, non_campaign_rules_count: workflowsCount }
}) => {
  const buildUrl = useCallback((orgParams, tab, status) => {
    const { as } = getPath("automationsPath", orgParams);

    return {
      href: `${status ? stringifyUrlAndParams(as, { status }) : as}#tab=${tab}`
    };
  }, []);

  const baseUrl = useMemo(() => {
    return auth.organization?.id
      ? getPath("sequenceStatusStatPath", {
          organization_id: auth.organization.id
        }).route
      : "";
  }, [auth.organization?.id]);

  const { data } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetcher: getSequenceStats
  });

  const getSequenceLinks = useCallback(() => {
    const { attributes } = Object.values(data?.sequence || {})[0] || {};
    return [
      {
        name: "All",
        count: sequencesCount === undefined ? null : sequencesCount
      },
      {
        name: "Draft",
        count: attributes === undefined ? null : attributes.draft_count
      },
      {
        name: "Active",
        count: attributes === undefined ? null : attributes.active_count
      },
      {
        name: "Paused",
        count: attributes === undefined ? null : attributes.disabled_count
      },
      {
        name: "Scheduled",
        count: attributes === undefined ? null : attributes.scheduled_count
      },
      {
        name: "In progress",
        count: attributes === undefined ? null : attributes.running_count
      }
    ];
  }, [data, sequencesCount]);

  const getWorkflowLinks = useCallback(() => {
    const orgParams = {
      organization_id: auth.organization?.attributes?.slug
    };
    return [
      {
        name: "All",
        ...buildUrl(orgParams, "workflow"),
        count: workflowsCount === undefined ? null : workflowsCount
      },
      {
        name: "Active",
        ...buildUrl(orgParams, "workflow", "active")
      },
      {
        name: "Paused",
        ...buildUrl(orgParams, "workflow", "disabled")
      },
      {
        name: "Completed",
        ...buildUrl(orgParams, "workflow", "completed")
      }
    ];
  }, [auth.organization?.attributes?.slug, buildUrl, workflowsCount]);

  const canReadSequences = auth.member ? checkMemberCan({ auth, actions: [READ_SEQUENCES] }) : true;

  const canReadWorkflows = auth.member ? checkMemberCan({ auth, actions: [READ_WORKFLOWS] }) : true;

  return (
    <nav className="sub-sidebar">
      <CompanyHeaderSideBarBox auth={auth} online={online} />
      <div className="menu-links-wrapper">
        {canReadSequences && <RegularSideBarBox auth={auth} title="Sequence" resourceItems={getSequenceLinks()} />}
        {canReadWorkflows && <RegularSideBarBox auth={auth} title="Workflow" resourceItems={getWorkflowLinks()} />}
      </div>
    </nav>
  );
};

AutomationSidebar.propTypes = {
  online: PropTypes.bool.isRequired,
  getSequenceStats: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getSequenceStats })(AutomationSidebar);
