import dayjs from "dayjs";
import produce from "immer";
import autoBind from "auto-bind";
import pluralize from "pluralize";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Component, createRef } from "react";

import InvoiceStats from "./stats";
import InvoiceHeader from "./header";
import InvoicesFooter from "./footer";
import Header from "../common/header";
import getPath from "../../config/url";
import InvoiceModal from "./invoiceModal";
import CreateInvoice from "./slideout/show";
import TableDropdown from "./tableDropdown";
import EmptyState from "../../components/empty";
import PeopleSlideout from "../people/slideout";
import DistroModal from "../../components/modal";
import withCheckboxes from "../hocs/withCheckboxes";
import { formatTableDate } from "../../lib/dateUtil";
import { checkMemberCan } from "../common/can/member";
import Checkbox from "../../components/inputs/checkbox";
import WithSwrPages from "../../components/swr/withSwrPages";
import getInvoices from "../../actions/invoices/getInvoices";
import updatePrompt from "../../actions/prompt/updatePrompt";
import makeGetReversedIds from "../../selectors/reversedIds";
import postActions from "../../lib/notifications/postActions";
import { getImageOrIcon } from "../../lib/resourceUtil/people";
import { orgVocab } from "../../lib/resourceUtil/organization";
import updateInvoice from "../../actions/invoices/updateInvoice";
import destroyInvoice from "../../actions/invoices/destroyInvoice";
import LocalSlideOut from "../../components/slideOut/localSlideOut";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { dispatchOtherReplay, tableRowHeight } from "../../lib/object";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import getResourceFilters from "../../actions/utilities/getResourceFilters";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";
import updateOrganizationStat from "../../actions/reports/organizationStats/updateOrganizationStat";
import { READ_PEOPLE, EDIT_INVOICES, CREATE_INVOICES, DELETE_INVOICES } from "../../config/ability/constants";

const EDIT_ACTIONS = [EDIT_INVOICES];
const CREATE_ACTIONS = [CREATE_INVOICES];
const VIEW_PEOPLE_ACTIONS = [READ_PEOPLE];
const DELETE_ACTIONS = [DELETE_INVOICES];

const slideoutTabs = ["About", "Site Visit"];

// ToDo ensure user cannot charge unless there is a connected stripe account...using permissions

class Invoices extends Component {
  constructor(props) {
    super(props);
    const { invoiceIds } = props;
    this.state = {
      params: {},
      showSlideOut: false,
      currentSlideoutTab: "About"
    };
    this.baseUrl = "";
    this.groupCounts = [];
    this.pageKey = "invoice_index";
    this.infiniteLoaderRef = createRef();
    this.getReversedIds = makeGetReversedIds();
    autoBind(this);
  }

  componentDidUpdate(prevProps, prevState) {
    const { showSlideOut, currentSlideoutTab } = this.state;
    const { auth, online, indexData, canViewInvoices, hasSlideoutData } = this.props;
    if (!this.canViewPeople || !canViewInvoices) {
      this.closePersonSlideout();
    } else if (
      hasSlideoutData &&
      (auth !== prevProps.auth ||
        online !== prevProps.online ||
        indexData !== prevProps.indexData ||
        currentSlideoutTab !== prevState.currentSlideoutTab)
    ) {
      this.openPersonSlideout();
    }
    if (showSlideOut) {
      if (this.selectedInvoiceId) {
        if (!this.canEditInvoices) {
          this.setInvoiceId(undefined);
          this.updateState({ showSlideOut: false });
        }
      } else {
        if (!this.canCreateInvoices) {
          this.updateState({ showSlideOut: false });
        }
      }
    }
  }

  generateUrl() {
    const { auth } = this.props;
    if (this.baseUrl === "" && auth.organization?.id) {
      this.baseUrl = getPath("getInvoicesPath", {
        organization_id: auth.organization.id
      }).as;
    }
  }

  onData(data) {
    const { setIndexData } = this.props;
    setIndexData(data);
  }

  setGroupCounts() {
    const { invoiceIds } = this.props;
    if (!invoiceIds.length && this.groupCounts.length) {
      this.groupCounts = [];
    } else if (invoiceIds.length && this.groupCounts[0] !== invoiceIds.length) {
      this.groupCounts = [invoiceIds.length];
    }
  }

  closePersonSlideout() {
    const { setSlideoutData } = this.props;
    this.selectedInvoiceId = undefined;
    setSlideoutData(undefined);
  }

  getSlideoutData() {
    const { currentSlideoutTab } = this.state;
    const { auth, online, indexData } = this.props;
    const invoice = indexData.invoice?.[this.selectedInvoiceId];
    const person = indexData.person?.[invoice?.attributes?.person_id];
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
        currentTab={currentSlideoutTab}
        updateResource={this.onInvoiceAdd}
        closeSlideout={this.closePersonSlideout}
        setCurrentTab={(tab) => this.updateState({ currentSlideoutTab: tab })}
      />
    );
  }

  openPersonSlideout() {
    const { auth, setSlideoutData } = this.props;
    if (checkMemberCan({ auth, actions: VIEW_PEOPLE_ACTIONS })) setSlideoutData(this.getSlideoutData());
  }

  onNameClick(id) {
    this.selectedInvoiceId = id;
    this.openPersonSlideout();
  }

  setActionCallbacks({ onAdd, onDelete, clearSwrPages }) {
    this.onInvoiceAdd = onAdd;
    this.onInvoiceDelete = onDelete;
    this.clearSwrPages = clearSwrPages;
  }

  editInvoice() {
    this.openInvoiceSlideOut();
  }

  afterSave(response, scrollToTop = false) {
    this.onInvoiceAdd(response);
    if (scrollToTop) {
      const { openToastr, auth } = this.props;
      this.infiniteLoaderRef.current.scrollToIndex(0);
      openToastr(
        postActions({
          auth,
          actionKey: "afterCreateInvoice",
          resource: Object.values(response.invoice)[0]
        })
      );
    }
  }

  setInvoiceId(invoiceId) {
    this.selectedInvoiceId = invoiceId;
  }

  showRemoveInvoicePrompt() {
    const { updatePrompt, indexData } = this.props;
    const invoice = indexData.invoice[this.selectedInvoiceId];
    const message = `Delete Invoice <b>${invoice.attributes.number}</b>?`;
    updatePrompt({
      message,
      open: true,
      headerText: "Delete Invoice",
      callback: this.removeInvoice
    });
  }

  openInvoiceSlideOut() {
    this.updateState({ showSlideOut: true });
  }

  closeSlideOut() {
    this.updateState({ showSlideOut: false });
    this.setInvoiceId(undefined);
  }

  updateState(data) {
    this.setState(
      produce((draft) => {
        if (data.params && data.validFilters) {
          this.clearSwrPages(this.baseUrl, data.params);
          draft.params = data.params;
        }

        if (data.showSlideOut !== undefined) {
          draft.showSlideOut = data.showSlideOut;
        }

        if (data.currentSlideoutTab) {
          draft.currentSlideoutTab = data.currentSlideoutTab;
        }
      })
    );
  }

  removeInvoice() {
    const { online, updatePrompt, destroyInvoice, organizationStat, updateOrganizationStat } = this.props;
    if (online) {
      dispatchOtherReplay(this.removeInvoice);

      destroyInvoice(this.selectedInvoiceId).then(() => {
        const payload = { invoices_count: organizationStat.invoices_count - 1 };

        updateOrganizationStat(payload);
        this.onInvoiceDelete(this.selectedInvoiceId);
        updatePrompt({ open: false });
      });
    }
  }

  handleSelectAll(e) {
    const { handleSelectAll, invoiceIds } = this.props;
    handleSelectAll(e, invoiceIds);
  }

  handleSelectInvoice(e) {
    const { handleCheckBoxChange, invoiceIds } = this.props;
    handleCheckBoxChange(e, invoiceIds);
  }

  showToggleInvoiceCancelPrompt() {
    const { updatePrompt, indexData } = this.props;
    const invoice = indexData.invoice[this.selectedInvoiceId];
    const headerText = invoice.attributes.cancelled ? "Activate" : "Cancel";
    const message = `${headerText} invoice <b>${invoice.attributes.number}</b>?`;
    updatePrompt({
      message,
      headerText,
      open: true,
      callback: this.toggleInvoiceCancel
    });
  }

  toggleInvoiceCancel() {
    const { updateInvoice, updatePrompt, online, indexData } = this.props;
    if (!online) return;

    const { attributes } = indexData.invoice[this.selectedInvoiceId];

    dispatchOtherReplay(this.toggleInvoiceCancel);

    updateInvoice({
      type: "for_cancel",
      id: this.selectedInvoiceId,
      cancelled: !attributes.cancelled
    })
      .then((response) => {
        this.onInvoiceAdd(response);
        updatePrompt({ open: false });
      })
      .catch((error) => console.log(error));
  }

  invoiceSlideOutContent() {
    const { indexData } = this.props;
    const invoice = indexData?.invoice?.[this.selectedInvoiceId];
    const customer = indexData?.person?.[invoice?.attributes.person_id];
    const { auth, online, organizationStat } = this.props;
    const { showSlideOut } = this.state;
    return (
      <LocalSlideOut open={showSlideOut} extraClasses={["create-invoice"]}>
        <CreateInvoice
          auth={auth}
          online={online}
          invoice={invoice}
          customer={customer}
          afterSave={this.afterSave}
          closeSlideOut={this.closeSlideOut}
          organizationStat={organizationStat}
        />
      </LocalSlideOut>
    );
  }

  statusRenderer({ views_count, due_at, paid, cancelled }) {
    if (paid) return <span className="table-label green">Paid</span>;
    if (cancelled) return <span className="table-label">Cancelled</span>;
    const daysOverdue = dayjs().diff(dayjs(due_at), "days");
    if (daysOverdue > 0) {
      return <span className="table-label red">{`Overdue: ${pluralize("day", daysOverdue, true)}`}</span>;
    }
    if (views_count) {
      return <span className="table-label">{`Viewed: ${pluralize("time", views_count, true)}`}</span>;
    }
    return <span className="table-label">Open</span>;
  }

  renderInvoiceHeader() {
    const { auth, selectAll } = this.props;
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">
            <Checkbox name="all" checked={selectAll} onChange={this.handleSelectAll} />
          </div>
          <div className="table-cell">{orgVocab(auth).contacts?.toUpperCase()}</div>
          <div className="table-cell">INVOICE TITLE</div>
          <div className="table-cell">INVOICE NUMBER</div>
          <div className="table-cell">SEND DATE</div>
          <div className="table-cell">DUE DATE</div>
          <div className="table-cell">STATUS</div>
          <div className="table-cell">Actions</div>
        </div>
      </div>
    );
  }

  renderSkeleton(rows = 5) {
    return <RegularTableSkeleton rows={rows} columns={7} />;
  }

  renderInvoiceRow(index) {
    const { indexData, invoiceIds, checkedItems, selectAll } = this.props;
    const invoice = indexData.invoice[invoiceIds[index]];
    const { attributes } = invoice;
    const customer = indexData.person[attributes.person_id];
    return (
      <div className="table-row">
        <div className="table-cell" onClick={(event) => event.stopPropagation()}>
          <Checkbox
            _index={index}
            name={invoice.id}
            onChange={this.handleSelectInvoice}
            checked={checkedItems.get(invoice.id) || selectAll}
          />
        </div>
        <div className="table-cell">
          <div className="table-contact-group">
            {getImageOrIcon({
              initial: customer.attributes.full_name[0],
              colorCode: customer.attributes.color_code
            })}
            <a className="table-contact-name" onClick={() => this.onNameClick(invoice.id)}>
              {customer.attributes.full_name || "Unknown"}
            </a>
          </div>
        </div>
        <div className="table-cell">{attributes.title}</div>
        <div className="table-cell">{`#${attributes.number}`}</div>
        <div className="table-cell">{attributes.send_at ? formatTableDate(attributes.send_at) : "--"}</div>
        <div className="table-cell">{attributes.due_at ? formatTableDate(attributes.due_at) : "--"}</div>
        <div className="table-cell">{this.statusRenderer(attributes)}</div>
        <div className="table-cell">
          <TableDropdown
            id={invoice.id}
            attributes={attributes}
            canEdit={this.canEditInvoices}
            editInvoice={this.editInvoice}
            setInvoiceId={this.setInvoiceId}
            canDelete={this.canDeleteInvoices}
            showRemoveInvoicePrompt={this.showRemoveInvoicePrompt}
            showToggleInvoiceCancelPrompt={this.showToggleInvoiceCancelPrompt}
          />
        </div>
      </div>
    );
  }

  renderEmptyState() {
    return <EmptyState type="invoice" />;
  }

  renderInvoiceModal() {
    const { showSlideOut } = this.state;
    const { auth, online, organizationStat } = this.props;
    return (
      <DistroModal open={showSlideOut} closeModal={this.closeSlideOut} modalClass="request-payment-modal relay-modal">
        <InvoiceModal
          auth={auth}
          online={online}
          cancel={this.closeSlideOut}
          afterSave={this.closeSlideOut}
          organizationStat={organizationStat}
        />
      </DistroModal>
    );
  }

  fetchOn() {
    const { canViewInvoices } = this.props;
    if (canViewInvoices) return true;

    throw "cannot view invoices";
  }

  render() {
    const { params } = this.state;

    const { auth, online, invoiceIds, getInvoices, checkedItems, organizationStat } = this.props;

    this.generateUrl();
    this.canEditInvoices = checkMemberCan({ auth, actions: EDIT_ACTIONS });
    this.canDeleteInvoices = checkMemberCan({ auth, actions: DELETE_ACTIONS });
    this.canCreateInvoices = checkMemberCan({ auth, actions: CREATE_ACTIONS });
    this.canViewPeople = checkMemberCan({ auth, actions: VIEW_PEOPLE_ACTIONS });

    return (
      <>
        {/*{this.renderInvoiceModal()}*/}
        {this.invoiceSlideOutContent()}
        <section className="dashboard-wrapper">
          <Header title="Invoices" auth={auth} online={online} />
          <section className="dashboard-body">
            <section className="reports tab-content-wrapper is-opened">
              <InvoiceHeader
                auth={auth}
                online={online}
                pageKey={this.pageKey}
                openInvoiceSlideOut={() => {
                  this.setInvoiceId(null);
                  this.openInvoiceSlideOut();
                }}
                updateState={this.updateState}
                canCreate={this.canCreateInvoices}
              />
              <InvoiceStats />
              <div className="table-wrapper transactions">
                <div className="table is-fullwidth is-hoverable">
                  <div className="table-body">
                    <WithSwrPages
                      auth={auth}
                      online={online}
                      params={params}
                      resource="invoice"
                      onData={this.onData}
                      fetcher={getInvoices}
                      fetchOn={this.fetchOn}
                      baseUrl={this.baseUrl}
                      setCallbacks={this.setActionCallbacks}
                    >
                      {({ loadMore, isLoadingMore, isReachingEnd }) => {
                        this.setGroupCounts();
                        return (
                          <GroupedTable
                            loadMore={loadMore}
                            loading={isLoadingMore}
                            contentIds={invoiceIds}
                            isReachingEnd={isReachingEnd}
                            skeleton={this.renderSkeleton}
                            groupCounts={this.groupCounts}
                            fixedItemHeight={tableRowHeight}
                            loaderRef={this.infiniteLoaderRef}
                            groupContent={this.renderInvoiceHeader}
                            renderContentRow={this.renderInvoiceRow}
                            noContentRenderer={this.renderEmptyState}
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
            <InvoicesFooter
              numberOfSelectedInvoices={checkedItems.size}
              numberOfInvoices={organizationStat.invoices_count}
            />
          )}
        </section>
      </>
    );
  }
}

Invoices.propTypes = {
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  getInvoices: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  setIndexData: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  updateInvoice: PropTypes.func.isRequired,
  destroyInvoice: PropTypes.func.isRequired,
  canViewInvoices: PropTypes.bool.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  setSlideoutData: PropTypes.func.isRequired,
  hasSlideoutData: PropTypes.func.isRequired,
  getResourceFilters: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  indexData: PropTypes.instanceOf(Object).isRequired,
  invoiceIds: PropTypes.instanceOf(Array).isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(
  connect(null, {
    openToastr,
    getInvoices,
    updatePrompt,
    updateInvoice,
    destroyInvoice,
    getResourceFilters,
    updateOrganizationStat
  })(Invoices)
);
