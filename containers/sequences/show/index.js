import PropTypes from "prop-types";
import { connect } from "react-redux";
import { withRouter } from "next/router";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import Steps from "./steps";
import Header from "./header";
import Audiences from "./audiences";
import SequenceStats from "./stats";
import Exclusions from "./exclusions";
import getPath from "../../../config/url";
import DistroTabs from "../../../components/distroTabs";
import BreadCrumb from "../../../components/breadCrumb";
import { checkMemberCan } from "../../common/can/member";
import { useWithSWR } from "../../../components/swr/withSWR";
import showSequence from "../../../actions/sequences/showSequence";
import { READ_SEQUENCES } from "../../../config/ability/constants";
import useExclusionPermission from "../../../components/hooks/sequences/useExclusionsPermission";

const READ_ACTIONS = [READ_SEQUENCES];

const HEADER_ACTIONS_NODE_ID = "sequenceActionsNode";
const ATTR_SELECTOR_NODE_ID = "ATTR_SELECTOR_NODE_ID";

const tabsObject = { steps: 0, stats: 1, audience: 2, exclusions: 3 };

const SequenceShow = ({ auth, router, online, showSequence }) => {
  const {
    query: { id }
  } = router;

  const tabIndexSetter = useRef();

  const setTabIndexSetter = useCallback((fn) => {
    tabIndexSetter.current = fn;
  }, []);

  const [currentTab, setCurrentTab] = useState();

  const baseUrl = useMemo(() => {
    if (auth.organization?.id && id) {
      return getPath("showSequencePath", {
        id,
        organization_id: auth.organization.id
      }).as;
    }
    return "";
  }, [auth.organization?.id, id]);

  // TODO update for permissions
  const canRead = checkMemberCan({ auth, actions: READ_ACTIONS }) || true; // todo remove true

  const fetchOn = () => {
    if (canRead && auth.organization?.id && id) return true;

    throw new Error("cannot view sequence");
  };

  const { data, mutateData } = useWithSWR({
    auth,
    online,
    fetchOn,
    baseUrl,
    fetcher: showSequence
  });

  const sequence = useMemo(() => (data?.sequence ? Object.values(data.sequence)[0] : undefined), [data]);

  useEffect(() => {
    if (auth.organization && sequence && !sequence.attributes.ready_to_start) {
      router.push(
        getPath("automationsPath", {
          organization_id: auth.organization.attributes.slug
        }).as
      );
    }
  }, [auth?.organization, router, sequence]);

  const { exclusionsAllowed, renderUpgradeTrigger } = useExclusionPermission({ auth });

  const getTabs = useCallback(() => {
    return [
      {
        tabIndex: 0,
        disabled: false,
        title: <a>Steps</a>,
        panel: (
          <Steps
            auth={auth}
            online={online}
            sequence={sequence}
            mutateSequence={mutateData}
            headerActionsNodeId={HEADER_ACTIONS_NODE_ID}
          />
        )
      },
      {
        tabIndex: 1,
        disabled: false,
        title: <a>Stats</a>,
        panel: (
          <SequenceStats auth={auth} online={online} sequenceId={id} headerActionsNodeId={HEADER_ACTIONS_NODE_ID} />
        )
      },
      {
        tabIndex: 2,
        disabled: false,
        title: <a>Audience</a>,
        panel: (
          <Audiences
            id={id}
            auth={auth}
            online={online}
            sequence={sequence}
            attrSelectorNodeId={ATTR_SELECTOR_NODE_ID}
          />
        )
      },
      {
        tabIndex: 3,
        disabled: !exclusionsAllowed,
        panel: <Exclusions auth={auth} online={online} sequenceId={id} exclusionsAllowed={exclusionsAllowed} />,
        title: (
          <a className="upgrade-dropdown">Exclusions {auth?.member && !exclusionsAllowed && renderUpgradeTrigger()}</a>
        )
      }
    ];
  }, [auth, online, sequence, mutateData, id, exclusionsAllowed, renderUpgradeTrigger]);

  const [tabs, setTabs] = useState(() => getTabs());

  useEffect(() => {
    setTabs(getTabs);
  }, [getTabs]);

  useEffect(() => {
    if (auth?.member && !exclusionsAllowed && currentTab === "exclusions") {
      tabIndexSetter.current(tabsObject.steps);
    }
  }, [auth?.member, currentTab, exclusionsAllowed]);

  const crumbs = useMemo(() => {
    if (!sequence || !auth.organization?.attributes?.slug) return undefined;

    return [
      [
        "Sequences",
        `${
          getPath("automationsPath", {
            organization_id: auth.organization.attributes.slug
          }).as
        }#tab=sequence`
      ],
      [sequence.attributes.name]
    ];
  }, [auth.organization?.attributes?.slug, sequence]);

  const tabClass = useMemo(() => {
    if (currentTab === "exclusions") return "team-settings ";
    if (currentTab === "stats") return "reports ";
    return "";
  }, [currentTab]);

  return (
    <section className="dashboard-wrapper">
      <Header auth={auth} online={online} sequence={sequence} actionsNodeId={HEADER_ACTIONS_NODE_ID} />
      <section className="dashboard-body">
        <div className="table-options-wrapper">
          <BreadCrumb crumbs={crumbs} />
        </div>
        <DistroTabs
          tabs={tabs}
          tabsObject={tabsObject}
          pathName="showSequencePath"
          onTabSelect={setCurrentTab}
          selectedTabClassName="active"
          tabClassName="custom-tab-item"
          tabListClassName="custom-tabs"
          setTabIndexSetter={setTabIndexSetter}
          postTabListNodeId={ATTR_SELECTOR_NODE_ID}
          tabsClassName={`${tabClass}tab-content-wrapper scrollable is-opened`}
          tabListWrapperClassName="custom-tab-container bt-space custom-tabs top-sp"
        />
      </section>
    </section>
  );
};

SequenceShow.propTypes = {
  online: PropTypes.bool.isRequired,
  showSequence: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  router: PropTypes.instanceOf(Object).isRequired
};

export default withRouter(connect(null, { showSequence })(SequenceShow));
