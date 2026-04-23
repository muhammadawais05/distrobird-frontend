import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useState, useEffect } from "react";

import ChargeModal from "./chargeModal";
import Header from "../../common/header";
import getPath from "../../../config/url";
import ChargesHeader from "./chargesHeader";
import ChargesReport from "./chargesReport";
import ChargesFooter from "./chargesFooter";
import TableDropdown from "./tableDropdown";
import Image from "../../../components/image";
import EmptyState from "../../../components/empty";
import PeopleSlideout from "../../people/slideout";
import RefundModal from "../../refunds/createModal";
import DistroModal from "../../../components/modal";
import withCheckboxes from "../../hocs/withCheckboxes";
import { numberWithCommas } from "../../../lib/number";
import { checkMemberCan } from "../../common/can/member";
import Checkbox from "../../../components/inputs/checkbox";
import { cardImages } from "../../../lib/resourceUtil/cards";
import WithSwrPages from "../../../components/swr/withSwrPages";
import { orgVocab } from "../../../lib/resourceUtil/organization";
import { cardImageLabel, tableRowHeight } from "../../../lib/object";
import { paymentSources } from "../../../lib/resourceUtil/transactions";
import { formatTableDate, formatTableTime } from "../../../lib/dateUtil";
import GroupedTable from "../../../components/infiniteLoader/groupedTable";
import getTransactions from "../../../actions/transactions/getTransactions";
import RegularTableSkeleton from "../../../components/skeletons/table/regularTable";
import { getImageOrIcon, getPersonDefaultInfo } from "../../../lib/resourceUtil/people";
import { READ_PEOPLE, REFUND_TRANSACTIONS, CREATE_TRANSACTIONS } from "../../../config/ability/constants";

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
  setIndexData,
  getCheckedIds,
  transactionIds,
  setSlideoutData,
  handleSelectAll,
  getTransactions,
  organizationStat,
  hasSlideoutData,
  canViewTransactions,
  handleCheckBoxChange
}) => {
  const onAdd = useRef();
  const onDelete = useRef();
  const baseUrl = useRef("");
  const groupCounts = useRef([]);
  const clearSwrPages = useRef();
  const infiniteLoaderRef = useRef();
  const selectedTransactionId = useRef();

  const [params, setParams] = useState({});
  const [refundId, setRefundId] = useState();
  const [showChargeModal, setShowChargeModal] = useState(false);
  const [currentSlideoutTab, setCurrentSlideoutTab] = useState("About");

  const updateState = (data) => {
    if (data.params && data.validFilters) {
      clearSwrPages.current(baseUrl.current, data.params);
      setParams(data.params);
    }

    if (data.toggleChargeModal) {
      setShowChargeModal(!showChargeModal);
    }

    if (data.refundId !== undefined) {
      setRefundId(data.refundId);
    }
  };

  const onData = (data) => setIndexData(data);

  const setActionCallbacks = (callbacks) => {
    onAdd.current = callbacks.onAdd;
    onDelete.current = callbacks.onDelete;
    clearSwrPages.current = callbacks.clearSwrPages;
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

  const fetchOn = () => {
    if (canViewTransactions) return true;

    throw "cannot view transactions";
  };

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

  const setTransactionId = (transactionId) => (selectedTransactionId.current = transactionId);

  const triggerRefund = (transactionId) => {
    if (!transactionId && checkedItems.size !== 1) return;

    const refundId = transactionId || getCheckedIds()[0];
    updateState({ refundId });
  };

  useEffect(() => {
    if (!canViewPeople) closePersonSlideout();
  }, [canViewPeople]);

  useEffect(() => {
    hasSlideoutData && openPersonSlideout();
  }, [auth, online, currentSlideoutTab, indexData]);

  useEffect(() => {
    if (showChargeModal) setShowChargeModal(canCreateTransaction);
    if (refundId && !canRefundTransaction) setRefundId(undefined);
  }, [canCreateTransaction, canRefundTransaction]);

  const onCheckSelectAll = (e) => handleSelectAll(e, transactionIds);
  const onCheckBoxChange = (e) => handleCheckBoxChange(e, transactionIds);

  const renderEmptyState = () => <EmptyState type="charge" />;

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
            triggerRefund={triggerRefund}
            canRefund={canRefundTransaction}
            setTransactionId={setTransactionId}
          />
        </div>
      </div>
    );
  };

  const renderSkeleton = (rows = 5) => {
    return <RegularTableSkeleton rows={rows} columns={8} />;
  };

  const renderChargeModal = () => {
    return (
      <DistroModal
        open={showChargeModal}
        modalClass="charge-customer-modal relay-modal"
        closeModal={() => updateState({ toggleChargeModal: true })}
      >
        <ChargeModal
          auth={auth}
          online={online}
          afterCharge={afterCharge}
          organizationStat={organizationStat}
          closeChargeModal={() => updateState({ toggleChargeModal: true })}
        />
      </DistroModal>
    );
  };

  const renderRefundModal = () => {
    if (!refundId) return "";

    return (
      <DistroModal
        open
        modalClass="refund-customer-modal relay-modal"
        closeModal={() => updateState({ refundId: null })}
      >
        <RefundModal
          online={online}
          callback={afterRefund}
          organizationStat={organizationStat}
          transaction={indexData.transaction[refundId]}
          closeRefundModal={() => updateState({ refundId: null })}
        />
      </DistroModal>
    );
  };

  const afterRefund = () => {
    onDelete.current(refundId);
    updateState({ refundId: null });
  };

  const afterCharge = (response) => {
    if (Object.values(response.transaction)[0].attributes.status === "captured") {
      onAdd.current(response);
      infiniteLoaderRef.current.scrollToIndex(0);
    }
    updateState({ toggleChargeModal: true });
  };

  if (baseUrl.current === "" && auth.organization?.id) {
    baseUrl.current = getPath("chargesPath", {
      organization_id: auth.organization.id
    }).as;
  }

  const setGroupCounts = () => {
    if (!transactionIds.length && groupCounts.current.length) {
      groupCounts.current = [];
    } else if (transactionIds.length && groupCounts.current[0] !== transactionIds.length) {
      groupCounts.current = [transactionIds.length];
    }
  };

  return (
    <>
      {renderChargeModal()}
      {canRefundTransaction && renderRefundModal()}
      <section className="dashboard-wrapper">
        <Header auth={auth} online={online} title="Charges" />
        <section className="dashboard-body">
          <section className="reports tab-content-wrapper is-opened">
            <ChargesHeader
              auth={auth}
              online={online}
              onChange={updateState}
              toggleChargeModal={() => updateState({ toggleChargeModal: true })}
            />
            <ChargesReport />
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
                          loaderRef={infiniteLoaderRef}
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
          <ChargesFooter
            selectAll={selectAll}
            openRefundModal={triggerRefund}
            numberOfSelectedCharges={checkedItems.size}
            numberOfCharges={organizationStat.transactions_count}
          />
        )}
      </section>
    </>
  );
};

List.propTypes = {
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  setIndexData: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  getTransactions: PropTypes.func.isRequired,
  hasSlideoutData: PropTypes.bool.isRequired,
  setSlideoutData: PropTypes.func.isRequired,
  canViewTransactions: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  indexData: PropTypes.instanceOf(Object).isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  transactionIds: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(connect(null, { getTransactions })(List));
