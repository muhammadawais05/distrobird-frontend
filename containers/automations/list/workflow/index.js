import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRouter } from "next/router";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import RuleRow from "./row";
import RuleModal from "./modal";
import getPath from "../../../../config/url";
import { getRules } from "../../../../actions/rules";
import EmptyState from "../../../../components/empty";
import DistroModal from "../../../../components/modal";
import { checkMemberCan } from "../../../common/can/member";
import useWithSwrPages from "../../../../components/swr/withSwrPages";
import QueryFilter from "../../../../components/queryBuilder/queryFilter";
import ItemsTable from "../../../../components/infiniteLoader/itemsTable";
import RowSkeleton from "../../../../components/skeletons/campaign/sequenceRow";
import { EDIT_WORKFLOWS, READ_WORKFLOWS, DELETE_WORKFLOWS } from "../../../../config/ability/constants";
import { tabsHeight, headerHeight, filterBaseHeight, getFragmentsFromPath } from "../../../../lib/object";

const READ_ACTIONS = [READ_WORKFLOWS];
const EDIT_ACTIONS = [EDIT_WORKFLOWS];
const DELETE_ACTIONS = [DELETE_WORKFLOWS];

const FILTER_PAGE = { page: "rules_index" };

// TODO review all file paths to make sure I remove old stuff

const Workflow = ({ auth, online, getRules, canCreate, openModal, setOpenModal }) => {
  const router = useRouter();

  const filterBoxRef = useRef();

  const infiniteLoaderRef = useRef();

  const [params, setParams] = useState({});

  useEffect(() => {
    const { tab } = getFragmentsFromPath(router.asPath);
    if (tab === "workflow") {
      // TODO: SET FILTER PARAMS BASED ON STATUS
      console.log(router.query.status);
    }
  }, [router.asPath, router.query.status]);

  const [filterHeight, setFilterHeight] = useState(headerHeight + tabsHeight + filterBaseHeight);

  const closeModal = useCallback(() => setOpenModal(false), [setOpenModal]);

  const canEdit = checkMemberCan({ auth, actions: EDIT_ACTIONS });
  const canRead = checkMemberCan({ auth, actions: READ_ACTIONS });
  const canDelete = checkMemberCan({ auth, actions: DELETE_ACTIONS });

  const fetchOn = useCallback(() => {
    if (canRead && auth.organization?.id) return true;

    throw new Error("cannot view workflows");
  }, [auth.organization?.id, canRead]);

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id || !canRead) return undefined;

    return getPath("rulesPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization?.id, canRead]);

  const { data, onAdd, onDelete, clearSwrPages, loadMore, isLoadingMore, isReachingEnd } = useWithSwrPages({
    auth,
    online,
    params,
    baseUrl,
    fetchOn,
    resource: "rule",
    fetcher: getRules
  });

  const ruleIds = useMemo(() => {
    return Object.keys(data?.rule || {}).reverse();
  }, [data?.rule]);

  const updateFilters = useCallback(
    (filters) => {
      setFilterHeight(headerHeight + tabsHeight + filterBoxRef.current.offsetHeight);
      if (filters.params && filters.validFilters) {
        clearSwrPages(baseUrl, filters.params);
        setParams(filters.params);
      }
    },
    [baseUrl, clearSwrPages]
  );

  // TODO change this
  const renderSkeleton = useCallback((rows = 5) => <RowSkeleton rows={rows} />, []);

  const renderRuleRow = useCallback(
    (index) => {
      const rule = data.rule[ruleIds[index]];
      const member = data.member[rule.attributes.member_id];
      return (
        <RuleRow
          rule={rule}
          auth={auth}
          member={member}
          online={online}
          canEdit={canEdit}
          onRuleAdd={onAdd}
          canDelete={canDelete}
          onRuleDelete={onDelete}
        />
      );
    },
    [auth, canDelete, canEdit, data.member, data.rule, onAdd, onDelete, online, ruleIds]
  );

  const renderEmptyState = useCallback(() => {
    const props = { type: "workflow" };
    if (canCreate) props.callBack = () => setOpenModal(true); // TODO did we cover all these yet?
    return <EmptyState {...props} />;
  }, [canCreate, setOpenModal]);

  return (
    <>
      <DistroModal open={openModal} closeModal={closeModal} modalClass="create-automation-modal">
        <RuleModal auth={auth} online={online} closeModal={closeModal} />
      </DistroModal>
      <section className="table-options-wrapper" ref={filterBoxRef}>
        <div className="table-options-group level">
          <div className="level-left filters-section transactions">
            <div className="level-item">
              <QueryFilter auth={auth} online={online} params={FILTER_PAGE} onChange={updateFilters} />
            </div>
          </div>
          <div className="level-right">
            <div className="level-item" />
          </div>
        </div>
      </section>

      <div
        className="campaign-block-wrapper no-right-sp not-table"
        style={{ height: `calc(100vh - ${filterHeight}px)` }}
      >
        <ItemsTable
          loadMore={loadMore}
          contentIds={ruleIds}
          loading={isLoadingMore}
          skeleton={renderSkeleton}
          isReachingEnd={isReachingEnd}
          loaderRef={infiniteLoaderRef}
          renderContentRow={renderRuleRow}
          noContentRenderer={renderEmptyState}
        />
      </div>
    </>
  );
};

Workflow.propTypes = {
  online: PropTypes.bool.isRequired,
  getRules: PropTypes.func.isRequired,
  openModal: PropTypes.bool.isRequired,
  canCreate: PropTypes.bool.isRequired,
  setOpenModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getRules })(Workflow);
