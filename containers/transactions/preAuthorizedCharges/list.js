import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useEffect, useState } from "react";

import Header from "../../common/header";
import getPath from "../../../config/url";
import TableDropdown from "./tableDropdown";
import Image from "../../../components/image";
import EmptyState from "../../../components/empty";
import PeopleSlideout from "../../people/slideout";
import withCheckboxes from "../../hocs/withCheckboxes";
import { numberWithCommas } from "../../../lib/number";
import { checkMemberCan } from "../../common/can/member";
import Checkbox from "../../../components/inputs/checkbox";
import { cardImages } from "../../../lib/resourceUtil/cards";
import WithSwrPages from "../../../components/swr/withSwrPages";
import updatePrompt from "../../../actions/prompt/updatePrompt";
import createRefund from "../../../actions/refunds/createRefund";
import { orgVocab } from "../../../lib/resourceUtil/organization";
import PreAuthorizedChargesHeader from "./preAuthorizedChargesHeader";
import PreAuthorizedChargesFooter from "./preAuthorizedChargesFooter";
import { paymentSources } from "../../../lib/resourceUtil/transactions";
import { formatTableDate, formatTableTime } from "../../../lib/dateUtil";
import GroupedTable from "../../../components/infiniteLoader/groupedTable";
import getTransactions from "../../../actions/transactions/getTransactions";
import captureTransaction from "../../../actions/transactions/captureTransaction";
import RegularTableSkeleton from "../../../components/skeletons/table/regularTable";
import { getImageOrIcon, getPersonDefaultInfo } from "../../../lib/resourceUtil/people";
import { tableRowHeight, cardImageLabel, dispatchOtherReplay } from "../../../lib/object";
import updateOrganizationStat from "../../../actions/reports/organizationStats/updateOrganizationStat";
import { READ_PEOPLE, CREATE_TRANSACTIONS, REFUND_TRANSACTIONS } from "../../../config/ability/constants";

const VIEW_PEOPLE_ACTIONS = [READ_PEOPLE];
const CREATE_ACTIONS = [CREATE_TRANSACTIONS];
const REFUND_ACTIONS = [REFUND_TRANSACTIONS];

const slideoutTabs = ["About", "Site Visit"];

const List = ({
  auth,
  online,
  selectAll,
  indexData,
  checkedItems,
  createRefund,
  updatePrompt,
  setIndexData,
  transactionIds,
  handleSelectAll,
  getTransactions,
  setSlideoutData,
  hasSlideoutData,
  organizationStat,
  captureTransaction,
  canViewTransactions,
  handleCheckBoxChange,
  updateOrganizationStat
}) => {
  const onAdd = useRef();
  const onDelete = useRef();
  const baseUrl = useRef("");
  const groupCounts = useRef([]);
  const clearSwrPages = useRef();
  const selectedTransactionId = useRef();
  const pageKey = useRef("pre_authorized_index");

  const [params, setParams] = useState({});
  const [currentSlideoutTab, setCurrentSlideoutTab] = useState("About");

  const updateState = (data) => {
    if (data.params && data.validFilters) {
      clearSwrPages.current(baseUrl.current, data.params);
      setParams(data.params);
    }
  };

  const onData = (data) => setIndexData(data);

  const setActionCallbacks = (callbacks) => {
    onAdd.current = callbacks.onAdd;
    onDelete.current = callbacks.onDelete;
    clearSwrPages.current = callbacks.clearSwrPages;
  };

  const fetchOn = () => {
    if (canViewTransactions) return true;

    throw "cannot view transactions";
  };

  const canViewPeople = checkMemberCan({ auth, actions: VIEW_PEOPLE_ACTIONS });
  const canCreateTransaction = checkMemberCan({
    auth,
    actions: CREATE_ACTIONS
  });
  const canRefundTransaction = checkMemberCan({
    auth,
    actions: REFUND_ACTIONS
  });

  const closePersonSlideout = () => {
    selectedTransactionId.current = undefined;
    setSlideoutData(undefined);
  };

  const getSlideoutData = () => {
    const transaction = indexData.transaction?.[selectedTransactionId.current];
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
    selectedTransactionId.current = id;
    openPersonSlideout();
  };

  useEffect(() => {
    if (!canViewPeople) closePersonSlideout();
  }, [canViewPeople]);

  useEffect(() => {
    hasSlideoutData && openPersonSlideout();
  }, [auth, online, currentSlideoutTab, indexData]);

  const setTransactionId = (transactionId) => (selectedTransactionId.current = transactionId);

  const closePrompt = () => updatePrompt({ open: false });

  const capture = (id) => {
    if (!online) return;

    dispatchOtherReplay(capture, id);

    return captureTransaction(id).then(() => {
      const { transactions_count, pre_authorized_transactions_count } = organizationStat;

      const payload = {
        transactions_count: transactions_count + 1,
        pre_authorized_transactions_count: pre_authorized_transactions_count - 1
      };

      updateOrganizationStat(payload);
      onDelete.current(id);
      closePrompt();
    });
  };

  const triggerCapture = (transactionId) => {
    const transaction = indexData.transaction[transactionId];
    updatePrompt({
      open: true,
      headerText: "Complete charge",
      callback: () => capture(transactionId),
      disableWith: online ? undefined : "Yes",
      message: `Complete charge of ${numberWithCommas(transaction.attributes.amount / 100.0)} on xxxx xxxx xxxx ${
        transaction.attributes.card_details.last_four
      }?`
    });
  };

  const cancel = (id) => {
    if (!online) return;

    dispatchOtherReplay(cancel, id);

    return createRefund({ transaction_id: id }).then(() => {
      const { pre_authorized_transactions_count } = organizationStat;

      const payload = {
        pre_authorized_transactions_count: pre_authorized_transactions_count - 1
      };

      updateOrganizationStat(payload);
      onDelete.current(id);
      closePrompt();
    });
  };

  const triggerCancel = (transactionId) => {
    const transaction = indexData.transaction[transactionId];
    updatePrompt({
      open: true,
      headerText: "Cancel charge",
      callback: () => cancel(transactionId),
      disableWith: online ? undefined : "Yes",
      message: `Cancel charge of ${numberWithCommas(transaction.attributes.amount / 100.0)} on xxxx xxxx xxxx ${
        transaction.attributes.card_details.last_four
      }?`
    });
  };

  const onCheckSelectAll = (e) => handleSelectAll(e, transactionIds);
  const onCheckBoxChange = (e) => handleCheckBoxChange(e, transactionIds);

  const renderEmptyState = () => {
    return <EmptyState type="pre-authorized" />;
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
    const transaction = indexData.transaction[transactionIds[index]];
    const { attributes } = transaction;
    const person = indexData.person[attributes.person_id];
    const defaultChannels = person.attributes.default_channel_ids.map((id) => indexData.channel[id]);
    const clearbitData = indexData.clearbit_data?.[person.attributes.clearbit_data_id];
    const channelInfo = getPersonDefaultInfo(person, defaultChannels, clearbitData);
    return (
      <div className="table-row" key={transaction.id}>
        <div className="table-cell">
          <Checkbox
            _index={index}
            name={transaction.id}
            onChange={onCheckBoxChange}
            checked={checkedItems.get(transaction.id) || selectAll}
          />
        </div>
        <div className="table-cell">
          <div className="table-contact-group">
            {getImageOrIcon(channelInfo)}
            <a className="table-contact-name" onClick={() => onNameClick(transaction.id)}>
              {channelInfo.name || "Unknown"}
            </a>
          </div>
        </div>
        <div className="table-cell">{formatTableDate(attributes.created_at)}</div>
        <div className="table-cell">{formatTableTime(attributes.created_at)}</div>
        <div className="table-cell">{paymentSources[attributes.payment_source]}</div>
        <div className="table-cell">{numberWithCommas(attributes.amount / 100.0)}</div>
        <div className="table-cell">{attributes.card_details.name}</div>
        <div className="table-cell">
          <Image
            className="payment-card-icon"
            alt={attributes.card_details.brand}
            src={`/images/${cardImages[cardImageLabel(attributes.card_details.brand)]}.svg`}
          />
        </div>
        <div className="table-cell">{attributes.card_details.last_four}</div>
        <div className="table-cell has-options">
          <TableDropdown
            id={transaction.id}
            triggerCancel={triggerCancel}
            triggerCapture={triggerCapture}
            setTransactionId={setTransactionId}
            canCreateTransaction={canCreateTransaction}
            canRefundTransaction={canRefundTransaction}
          />
        </div>
      </div>
    );
  };

  const renderSkeleton = (rows = 5) => {
    return <RegularTableSkeleton rows={rows} columns={8} />;
  };

  if (baseUrl.current === "" && auth.organization?.id) {
    baseUrl.current = getPath("preAuthorizedPath", {
      organization_id: auth.organization.id
    }).route;
  }

  const setGroupCounts = () => {
    if (!transactionIds.length && groupCounts.current.length) {
      groupCounts.current = [];
    } else if (transactionIds.length && groupCounts.current[0] !== transactionIds.length) {
      groupCounts.current = [transactionIds.length];
    }
  };

  return (
    <section className="dashboard-wrapper">
      <Header auth={auth} online={online} title="Pre-Authorized" />
      <section className="dashboard-body">
        <section className="reports tab-content-wrapper is-opened">
          <PreAuthorizedChargesHeader auth={auth} online={online} onChange={updateState} pageKey={pageKey.current} />
          <div className="table-wrapper transactions">
            <div className="table is-fullwidth is-hoverable">
              <div className="table-body">
                <WithSwrPages
                  auth={auth}
                  online={online}
                  onData={onData}
                  params={params}
                  fetchOn={fetchOn}
                  resource="transaction"
                  baseUrl={baseUrl.current}
                  fetcher={getTransactions}
                  setCallbacks={setActionCallbacks}
                >
                  {({ loadMore, isLoadingMore, isReachingEnd }) => {
                    setGroupCounts();
                    return (
                      <GroupedTable
                        loadMore={loadMore}
                        loading={isLoadingMore}
                        skeleton={renderSkeleton}
                        contentIds={transactionIds}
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
        <PreAuthorizedChargesFooter
          selectAll={selectAll}
          numberOfSelectedCharges={checkedItems.size}
          numberOfCharges={organizationStat.pre_authorized_transactions_count}
        />
      )}
    </section>
  );
};

List.propTypes = {
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  setIndexData: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  createRefund: PropTypes.func.isRequired,
  setSlideoutData: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  hasSlideoutData: PropTypes.bool.isRequired,
  getTransactions: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  captureTransaction: PropTypes.func.isRequired,
  canViewTransactions: PropTypes.bool.isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  indexData: PropTypes.instanceOf(Object).isRequired,
  transactionIds: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(
  connect(null, {
    createRefund,
    updatePrompt,
    getTransactions,
    captureTransaction,
    updateOrganizationStat
  })(List)
);
