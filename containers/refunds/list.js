import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useEffect, useState } from "react";

import Header from "../common/header";
import getPath from "../../config/url";
import Image from "../../components/image";
import RefundsHeader from "./refundsHeader";
import RefundsFooter from "./refundsFooter";
import TableDropdown from "./tableDropdown";
import RefundsReport from "./refundsReport";
import EmptyState from "../../components/empty";
import PeopleSlideout from "../people/slideout";
import { tableRowHeight } from "../../lib/object";
import withCheckboxes from "../hocs/withCheckboxes";
import { numberWithCommas } from "../../lib/number";
import { checkMemberCan } from "../common/can/member";
import Checkbox from "../../components/inputs/checkbox";
import { cardImages } from "../../lib/resourceUtil/cards";
import getRefunds from "../../actions/refunds/getRefunds";
import WithSwrPages from "../../components/swr/withSwrPages";
import { orgVocab } from "../../lib/resourceUtil/organization";
import { READ_PEOPLE } from "../../config/ability/constants";
import { paymentSources } from "../../lib/resourceUtil/transactions";
import { formatTableDate, formatTableTime } from "../../lib/dateUtil";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";
import { getImageOrIcon, getPersonDefaultInfo } from "../../lib/resourceUtil/people";

const VIEW_PEOPLE_ACTIONS = [READ_PEOPLE];

const slideoutTabs = ["About", "Site Visit"];

const List = ({
  auth,
  online,
  indexData,
  refundIds,
  selectAll,
  getRefunds,
  checkedItems,
  setIndexData,
  handleSelectAll,
  setSlideoutData,
  hasSlideoutData,
  organizationStat,
  canViewTransactions,
  handleCheckBoxChange
}) => {
  const onAdd = useRef();
  const baseUrl = useRef("");
  const groupCounts = useRef([]);
  const clearSwrPages = useRef();
  const selectedRefundId = useRef();
  const [currentSlideoutTab, setCurrentSlideoutTab] = useState("About");

  const [params, setParams] = useState({});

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
    if (!refundIds.length && groupCounts.current.length) {
      groupCounts.current = [];
    } else if (refundIds.length && groupCounts.current[0] !== refundIds.length) {
      groupCounts.current = [refundIds.length];
    }
  };

  const setActionCallbacks = (callbacks) => {
    onAdd.current = callbacks.onAdd;
    clearSwrPages.current = callbacks.clearSwrPages;
  };

  const fetchOn = () => {
    if (canViewTransactions) return true;

    throw "cannot view transactions";
  };

  const setRefundId = (refundId) => (selectedRefundId.current = refundId);

  const canViewPeople = checkMemberCan({ auth, actions: VIEW_PEOPLE_ACTIONS });

  const closePersonSlideout = () => {
    selectedRefundId.current = undefined;
    setSlideoutData(undefined);
  };

  const getSlideoutData = () => {
    const refund = indexData.refund?.[selectedRefundId.current];
    const transaction = indexData.transaction?.[refund?.attributes?.transaction_id];
    const person = indexData.person?.[transaction?.attributes?.person_id];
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
    selectedRefundId.current = id;
    openPersonSlideout();
  };

  useEffect(() => {
    if (!canViewPeople) closePersonSlideout();
  }, [canViewPeople]);

  useEffect(() => {
    hasSlideoutData && openPersonSlideout();
  }, [auth, online, currentSlideoutTab, indexData]);

  const onCheckSelectAll = (e) => handleSelectAll(e, refundIds);
  const onCheckBoxChange = (e) => handleCheckBoxChange(e, refundIds);

  const renderEmptyState = () => {
    return <EmptyState type="refund" />;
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
          <div className="table-cell">SOURCE</div>
          <div className="table-cell">AMOUNT</div>
          <div className="table-cell">CARD NAME</div>
          <div className="table-cell">CARD TYPE</div>
          <div className="table-cell">CARD LAST FOUR</div>
          <div className="table-cell">ACTIONS</div>
        </div>
      </div>
    );
  };

  const renderTableRow = (index) => {
    const refund = indexData.refund[refundIds[index]];
    const transaction = indexData.transaction[refund.attributes.transaction_id];
    const person = indexData.person[transaction.attributes.person_id];
    const defaultChannels = person.attributes.default_channel_ids.map((id) => indexData.channel[id]);
    const clearbitData = indexData.clearbit_data?.[person.attributes.clearbit_data_id];
    const channelInfo = getPersonDefaultInfo(person, defaultChannels, clearbitData);
    return (
      <div className="table-row" key={refund.id}>
        <div className="table-cell">
          <Checkbox
            _index={index}
            name={refund.id}
            onChange={onCheckBoxChange}
            checked={checkedItems.get(refund.id) || selectAll}
          />
        </div>
        <div className="table-cell">
          <div className="table-contact-group">
            {getImageOrIcon(channelInfo)}
            <a className="table-contact-name" onClick={() => onNameClick(refund.id)}>
              {channelInfo.name || "Unknown"}
            </a>
          </div>
        </div>
        <div className="table-cell">{formatTableDate(refund.attributes.created_at)}</div>
        <div className="table-cell">{formatTableTime(refund.attributes.created_at)}</div>
        <div className="table-cell">{paymentSources[transaction.attributes.payment_source]}</div>
        <div className="table-cell">{numberWithCommas(refund.attributes.amount / 100.0)}</div>
        <div className="table-cell">{transaction.attributes.card_details.name}</div>
        <div className="table-cell">
          <Image
            className="payment-card-icon"
            alt={transaction.attributes.card_details.brand}
            src={`/images/${cardImages[transaction.attributes.card_details.brand.split(" ")[0].toLowerCase()]}.svg`}
          />
        </div>
        <div className="table-cell">{transaction.attributes.card_details.last_four}</div>
        <div className="table-cell has-options">
          <TableDropdown />
        </div>
      </div>
    );
  };

  const renderSkeleton = (rows = 5) => {
    return <RegularTableSkeleton rows={rows} columns={8} />;
  };

  if (baseUrl.current === "" && auth.organization?.id) {
    baseUrl.current = getPath("refundsPath", {
      organization_id: auth.organization.id
    }).route;
  }

  return (
    <section className="dashboard-wrapper">
      <Header auth={auth} online={online} title="Refunds" />
      <section className="dashboard-body">
        <section className="reports tab-content-wrapper is-opened">
          <RefundsHeader auth={auth} online={online} onChange={updateState} />
          <RefundsReport />
          <div className="table-wrapper transactions">
            <div className="table is-fullwidth is-hoverable">
              <div className="table-body">
                <WithSwrPages
                  auth={auth}
                  online={online}
                  onData={onData}
                  params={params}
                  resource="refund"
                  fetchOn={fetchOn}
                  fetcher={getRefunds}
                  baseUrl={baseUrl.current}
                  setCallbacks={setActionCallbacks}
                >
                  {({ loadMore, isLoadingMore, isReachingEnd }) => {
                    setGroupCounts();
                    return (
                      <GroupedTable
                        loadMore={loadMore}
                        loading={isLoadingMore}
                        skeleton={renderSkeleton}
                        contentIds={refundIds}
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
        <RefundsFooter numberOfSelectedCharges={checkedItems.size} numberOfCharges={organizationStat.refunds_count} />
      )}
    </section>
  );
};

List.propTypes = {
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  getRefunds: PropTypes.func.isRequired,
  setIndexData: PropTypes.func.isRequired,
  hasSlideoutData: PropTypes.bool.isRequired,
  setSlideoutData: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  canViewTransactions: PropTypes.bool.isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  refundIds: PropTypes.instanceOf(Array).isRequired,
  indexData: PropTypes.instanceOf(Object).isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(connect(null, { getRefunds })(List));
