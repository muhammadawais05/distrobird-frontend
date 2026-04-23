import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useEffect, useState, useCallback } from "react";

import Header from "../common/header";
import getPath from "../../config/url";
import Image from "../../components/image";
import TableDropdown from "./tableDropdown";
import PeopleSlideout from "../people/slideout";
import EmptyState from "../../components/empty";
import withCheckboxes from "../hocs/withCheckboxes";
import { numberWithCommas } from "../../lib/number";
import { checkMemberCan } from "../common/can/member";
import SubscriptionsHeader from "./subscriptionsHeader";
import SubscriptionsFooter from "./subscriptionsFooter";
import SubscriptionsReport from "./subscriptionsReport";
import Checkbox from "../../components/inputs/checkbox";
import { cardImages } from "../../lib/resourceUtil/cards";
import updatePrompt from "../../actions/prompt/updatePrompt";
import WithSwrPages from "../../components/swr/withSwrPages";
import { orgVocab } from "../../lib/resourceUtil/organization";
import { formatTableDate, formatTableTime } from "../../lib/dateUtil";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";
import { getImageOrIcon, getPersonDefaultInfo } from "../../lib/resourceUtil/people";
import { cardImageLabel, tableRowHeight, dispatchOtherReplay } from "../../lib/object";
import { READ_PEOPLE, CANCEL_ORGANIZATION_SUBSCRIPTIONS } from "../../config/ability/constants";
import getOrganizationSubscriptions from "../../actions/organizationSubscriptions/getOrganizationSubscriptions";
import cancelOrganizationSubscription from "../../actions/organizationSubscriptions/cancelOrganizationSubscription";

const VIEW_PEOPLE_ACTIONS = [READ_PEOPLE];
const CANCEL_ACTIONS = [CANCEL_ORGANIZATION_SUBSCRIPTIONS];

const slideoutTabs = ["About", "Site Visit"];

const Subscriptions = ({
  auth,
  online,
  selectAll,
  indexData,
  setIndexData,
  checkedItems,
  updatePrompt,
  setSlideoutData,
  subscriptionIds,
  handleSelectAll,
  hasSlideoutData,
  organizationStat,
  canViewTransactions,
  handleCheckBoxChange,
  getOrganizationSubscriptions,
  cancelOrganizationSubscription
}) => {
  const onAdd = useRef();
  const onDelete = useRef();
  const baseUrl = useRef("");
  const clearSwrPages = useRef();
  const groupCounts = useRef([]);
  const selectedSubscriptionId = useRef();

  const [params, setParams] = useState({});
  const [currentSlideoutTab, setCurrentSlideoutTab] = useState("About");

  const updateState = (data) => {
    if (data.params && data.validFilters) {
      clearSwrPages.current(baseUrl.current, data.params);
      setParams(data.params);
    }
  };

  const onData = (data) => {
    setIndexData(data);
  };

  const setGroupCounts = () => {
    if (!subscriptionIds.length && groupCounts.current.length) {
      groupCounts.current = [];
    } else if (subscriptionIds.length && groupCounts.current[0] !== subscriptionIds.length) {
      groupCounts.current = [subscriptionIds.length];
    }
  };

  const setActionCallbacks = (callbacks) => {
    onAdd.current = callbacks.onAdd;
    onDelete.current = callbacks.onDelete;
    clearSwrPages.current = callbacks.clearSwrPages;
  };

  const fetchOn = () => {
    if (canViewTransactions) return true;

    throw "cannot view subscriptions";
  };

  const canCancel = checkMemberCan({ auth, actions: CANCEL_ACTIONS });
  const canViewPeople = checkMemberCan({ auth, actions: VIEW_PEOPLE_ACTIONS });

  const closePersonSlideout = useCallback(() => {
    selectedSubscriptionId.current = undefined;
    setSlideoutData(undefined);
  }, [setSlideoutData]);

  const getSlideoutData = () => {
    const subscription = indexData.organization_subscription?.[selectedSubscriptionId.current];
    const card = indexData.card?.[subscription?.attributes.card_id];
    const person = indexData.person?.[card?.attributes?.cardable_id];
    const defaultChannels = (person?.attributes?.default_channel_ids || []).map((id) => indexData.channel[id]);
    const clearbitData = indexData.clearbit_data?.[person?.attributes?.clearbit_data_id];

    return (
      <PeopleSlideout
        auth={auth}
        online={online}
        resource={person}
        tabs={slideoutTabs}
        resourceType="person"
        channels={defaultChannels}
        clearbitData={clearbitData}
        updateResource={onAdd.current}
        currentTab={currentSlideoutTab}
        closeSlideout={closePersonSlideout}
        setCurrentTab={setCurrentSlideoutTab}
      />
    );
  };

  const openPersonSlideout = () => {
    if (canViewPeople) setSlideoutData(getSlideoutData());
  };

  const onNameClick = (id) => {
    selectedSubscriptionId.current = id;
    openPersonSlideout();
  };

  const setSubscriptionId = (subscriptionId) => {
    selectedSubscriptionId.current = subscriptionId;
  };

  useEffect(() => {
    if (!canViewPeople) closePersonSlideout();
  }, [canViewPeople, closePersonSlideout]);

  useEffect(() => {
    hasSlideoutData && openPersonSlideout();
  }, [auth, online, currentSlideoutTab, indexData]);

  const closePrompt = () => updatePrompt({ open: false });

  const cancel = (id) => {
    if (!online) return;

    dispatchOtherReplay(cancel, id);
    return cancelOrganizationSubscription(id).then(closePrompt);
  };

  const triggerCancel = (subscriptionId) => {
    const organization_subscription = indexData.organization_subscription[subscriptionId];
    const organization_plan = indexData.organization_plan[organization_subscription.attributes.plan_ids[0]];
    const card = indexData.card[organization_subscription.attributes.card_id];
    updatePrompt({
      open: true,
      headerText: "Cancel subscription",
      callback: () => cancel(subscriptionId),
      disableWith: online ? undefined : "Yes",
      message: `Cancel ${numberWithCommas(
        organization_plan.attributes.amount / 100.0
      )} subscription on xxxx xxxx xxxx ${card.attributes.last_four}?`
    });
  };

  const onCheckSelectAll = (e) => handleSelectAll(e, subscriptionIds);
  const onCheckBoxChange = (e) => handleCheckBoxChange(e, subscriptionIds);

  const renderEmptyState = () => {
    return <EmptyState type="subscription" />;
  };

  const renderTableHeader = () => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">
            <Checkbox name="all" checked={selectAll} onChange={onCheckSelectAll} />
          </div>
          <div className="table-cell">{orgVocab(auth).contacts?.toUpperCase()}</div>
          <div className="table-cell">DATE</div>
          <div className="table-cell">TIME</div>
          <div className="table-cell">AMOUNT</div>
          <div className="table-cell">STATUS</div>
          <div className="table-cell">CARD NAME</div>
          <div className="table-cell">CARD TYPE</div>
          <div className="table-cell">CARD LAST FOUR</div>
          <div className="table-cell">ACTIONS</div>
        </div>
      </div>
    );
  };

  const renderTableRow = (index) => {
    const organization_subscription = indexData.organization_subscription[subscriptionIds[index]];
    const organization_plan = indexData.organization_plan[organization_subscription.attributes.plan_ids[0]];
    const card = indexData.card[organization_subscription.attributes.card_id];
    const person = indexData.person[card.attributes.cardable_id];
    const defaultChannels = person.attributes.default_channel_ids.map((id) => indexData.channel[id]);
    const clearbitData = indexData.clearbit_data?.[person.attributes.clearbit_data_id];
    const channelInfo = getPersonDefaultInfo(person, defaultChannels, clearbitData);
    return (
      <div className="table-row" key={organization_subscription.id}>
        <div className="table-cell">
          <Checkbox
            _index={index}
            onChange={onCheckBoxChange}
            name={organization_subscription.id}
            checked={checkedItems.get(organization_subscription.id) || selectAll}
          />
        </div>
        <div className="table-cell">
          <div className="table-contact-group">
            {getImageOrIcon(channelInfo)}
            <a className="table-contact-name" onClick={() => onNameClick(organization_subscription.id)}>
              {channelInfo.name || "Unknown"}
            </a>
          </div>
        </div>
        <div className="table-cell">{formatTableDate(organization_subscription.attributes.created_at)}</div>
        <div className="table-cell">{formatTableTime(organization_subscription.attributes.created_at)}</div>
        <div className="table-cell">{numberWithCommas(organization_plan.attributes.amount / 100.0)}</div>
        <div className="table-cell">
          <span className="table-label">{organization_subscription.attributes.status}</span>
        </div>
        <div className="table-cell">{card.attributes.name}</div>
        <div className="table-cell">
          <Image
            alt={card.attributes.brand}
            className="payment-card-icon"
            src={`/images/${cardImages[cardImageLabel(card.attributes.brand)]}.svg`}
          />
        </div>
        <div className="table-cell">{card.attributes.last_four}</div>
        <div className="table-cell has-options">
          <TableDropdown
            canCancel={canCancel}
            triggerCancel={triggerCancel}
            id={organization_subscription.id}
            setSubscriptionId={setSubscriptionId}
          />
        </div>
      </div>
    );
  };

  const renderSkeleton = (rows = 5) => {
    return <RegularTableSkeleton rows={rows} columns={7} />;
  };

  if (baseUrl.current === "" && auth.organization?.id) {
    baseUrl.current = getPath("organizationSubscriptionsPath", {
      organization_id: auth.organization.id
    }).route;
  }

  return (
    <section className="dashboard-wrapper">
      <Header auth={auth} online={online} title="Subscriptions" />
      <section className="dashboard-body">
        <section className="reports tab-content-wrapper is-opened">
          <SubscriptionsHeader auth={auth} online={online} onChange={updateState} />
          <SubscriptionsReport />
          <div className="table-wrapper transactions">
            <div className="table is-fullwidth is-hoverable">
              <div className="table-body">
                <WithSwrPages
                  auth={auth}
                  online={online}
                  onData={onData}
                  params={params}
                  fetchOn={fetchOn}
                  baseUrl={baseUrl.current}
                  setCallbacks={setActionCallbacks}
                  resource="organization_subscription"
                  fetcher={getOrganizationSubscriptions}
                >
                  {({ loadMore, isLoadingMore, isReachingEnd }) => {
                    setGroupCounts();
                    return (
                      <GroupedTable
                        loadMore={loadMore}
                        loading={isLoadingMore}
                        skeleton={renderSkeleton}
                        contentIds={subscriptionIds}
                        isReachingEnd={isReachingEnd}
                        fixedItemHeight={tableRowHeight}
                        groupContent={renderTableHeader}
                        groupCounts={groupCounts.current}
                        renderContentRow={renderTableRow}
                        noContentRenderer={renderEmptyState}
                      />
                    );
                  }}
                </WithSwrPages>
              </div>
            </div>
          </div>
        </section>
      </section>
      {checkedItems.size > 0 && (
        <SubscriptionsFooter
          numberOfSelectedSubscriptions={checkedItems.size}
          numberOfSubscriptions={organizationStat.organization_subscriptions_count}
        />
      )}
    </section>
  );
};

Subscriptions.propTypes = {
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  setIndexData: PropTypes.func.isRequired,
  hasSlideoutData: PropTypes.bool.isRequired,
  setSlideoutData: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  canViewTransactions: PropTypes.bool.isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  indexData: PropTypes.instanceOf(Object).isRequired,
  getOrganizationSubscriptions: PropTypes.func.isRequired,
  subscriptionIds: PropTypes.instanceOf(Array).isRequired,
  cancelOrganizationSubscription: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(
  connect(null, {
    updatePrompt,
    getOrganizationSubscriptions,
    cancelOrganizationSubscription
  })(Subscriptions)
);
