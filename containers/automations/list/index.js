import PropTypes from "prop-types";
import { useMemo, useState, useCallback, useEffect } from "react";

import Workflow from "./workflow/index";
import AutomationHeader from "./header";
import Sequence from "./sequence/index";
import getPath from "../../../config/url";
import DistroTabs from "../../../components/distroTabs";
import { checkMemberCan } from "../../common/can/member";
import { CREATE_SEQUENCES, CREATE_WORKFLOWS } from "../../../config/ability/constants";

const CREATE_SEQUENCE_ACTIONS = [CREATE_SEQUENCES];
const CREATE_WORKFLOW_ACTIONS = [CREATE_WORKFLOWS];

const tabsObject = { sequence: 0, workflow: 1 };

// TODO review all file paths to make sure I remove old stuff
const Automations = ({ auth, online, organizationStat }) => {
  const [openModal, setOpenModal] = useState(false);
  const [automationType, setAutomationType] = useState();

  const canCreateSequence = checkMemberCan({
    auth,
    actions: CREATE_SEQUENCE_ACTIONS
  });

  const canCreateWorkflow = checkMemberCan({
    auth,
    actions: CREATE_WORKFLOW_ACTIONS
  });

  const licensedToCreate = checkMemberCan({
    auth,
    organizationStat,
    permissionType: "license",
    actions: CREATE_WORKFLOW_ACTIONS
  });

  const getTabs = useCallback(() => {
    return [
      {
        tabIndex: 0,
        disabled: false,
        title: <a>Sequence</a>,
        panel: <Sequence auth={auth} online={online} openModal={openModal} setOpenModal={setOpenModal} />
      },
      {
        tabIndex: 1,
        disabled: false,
        title: <a>Workflow</a>,
        panel: (
          <Workflow
            auth={auth}
            online={online}
            openModal={openModal}
            setOpenModal={setOpenModal}
            canCreate={canCreateWorkflow}
          />
        )
      }
    ];
  }, [auth, online, openModal, setOpenModal, canCreateWorkflow]);

  const [tabs, setTabs] = useState(() => getTabs());

  useEffect(() => {
    setTabs(getTabs);
  }, [getTabs]);

  const parsedHref = useMemo(() => {
    if (auth.organization) {
      return getPath("automationsPath", {
        organization_id: auth.organization.attributes.slug
      }).as;
    }
    return undefined;
  }, [auth.organization]);

  const onTabSelect = useCallback((selectedTab) => {
    setAutomationType(selectedTab);
  }, []);

  return (
    <section className="dashboard-wrapper">
      <AutomationHeader
        auth={auth}
        online={online}
        setOpenModal={setOpenModal}
        automationType={automationType}
        licensedToCreate={licensedToCreate}
        canCreateSequence={canCreateSequence}
        canCreateWorkflow={canCreateWorkflow}
      />
      <section className="dashboard-body">
        <DistroTabs
          tabs={tabs}
          tabsObject={tabsObject}
          parsedHref={parsedHref}
          onTabSelect={onTabSelect}
          pathName="automationsPath"
          selectedTabClassName="active"
          tabClassName="custom-tab-item"
          tabsClassName="tab-content-wrapper is-opened"
          tabListClassName="custom-tab-container bt-space top-sp"
        />
      </section>
    </section>
  );
};

Automations.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default Automations;
