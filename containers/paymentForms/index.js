import produce from "immer";
import autoBind from "auto-bind";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Component, createRef } from "react";

import pluralize from "pluralize";
import Header from "../common/header";
import getPath from "../../config/url";
import PaymentFormHeader from "./header";
import EmbedPaymentForm from "./embed/index";
import {
  EDIT_PAYMENT_FORMS,
  READ_PAYMENT_FORMS,
  CREATE_PAYMENT_FORMS,
  DELETE_PAYMENT_FORMS
} from "../../config/ability/constants";
import Image from "../../components/image";
import CreatePaymentForm from "./slideout/show";
import EmptyState from "../../components/empty";
import DistroModal from "../../components/modal";
import { numberWithCommas } from "../../lib/number";
import { formatTableDate } from "../../lib/dateUtil";
import { dispatchOtherReplay } from "../../lib/object";
import { checkMemberCan } from "../common/can/member";
import avatar1Image from "../../public/images/avatar1.jpg";
import WithSwrPages from "../../components/swr/withSwrPages";
import updatePrompt from "../../actions/prompt/updatePrompt";
import makeGetReversedIds from "../../selectors/reversedIds";
import LocalSlideOut from "../../components/slideOut/localSlideOut";
import ItemsTable from "../../components/infiniteLoader/itemsTable";
import RowSkeleton from "../../components/skeletons/products/indexRows";
import getPaymentForms from "../../actions/paymentForms/getPaymentForms";
import updatePaymentForm from "../../actions/paymentForms/updatePaymentForm";
import destroyPaymentForm from "../../actions/paymentForms/destroyPaymentForm";
import updateOrganizationStat from "../../actions/reports/organizationStats/updateOrganizationStat";

const VIEW_ACTIONS = [READ_PAYMENT_FORMS];
const EDIT_ACTIONS = [EDIT_PAYMENT_FORMS];
const CREATE_ACTIONS = [CREATE_PAYMENT_FORMS];
const DELETE_ACTIONS = [DELETE_PAYMENT_FORMS];

class PaymentForms extends Component {
  constructor(props) {
    super(props);
    this.state = {
      params: {},
      updating: null,
      paymentFormId: null,
      showSlideOut: false,
      slideOutAction: null,
      openEmbedPaymentFormModalFor: null
    };
    this.baseUrl = "";
    this.infiniteLoaderRef = createRef();
    this.pageKey = "payment_forms_index";
    this.getReversedIds = makeGetReversedIds();
    this.paymentFormIds = [];
    autoBind(this);
  }

  componentDidUpdate() {
    const { showSlideOut, openEmbedPaymentFormModalFor } = this.state;
    if (!this.canCreatePaymentForms && showSlideOut) {
      this.updateState({ showSlideOut: false });
    }
    if (!this.canViewPaymentForms && openEmbedPaymentFormModalFor) {
      this.updateState({ openEmbedPaymentFormModalFor: null });
    }
  }

  onData(data) {
    this.paymentFormIds = this.getReversedIds(data.payment_form);
    this.indexData = data;
  }

  setActionCallbacks({ onAdd, onDelete, clearSwrPages }) {
    this.onPaymentFormAdd = onAdd;
    this.onPaymentFormDelete = onDelete;
    this.clearSwrPages = clearSwrPages;
  }

  generateUrl() {
    const { auth } = this.props;
    if (this.baseUrl === "" && auth.organization?.id) {
      this.baseUrl = getPath("paymentFormsPath", {
        organization_id: auth.organization.id
      }).route;
    }
  }

  afterSave(response, scrollToTop = false) {
    this.onPaymentFormAdd(response);
    if (scrollToTop) this.infiniteLoaderRef.current.scrollToIndex(0);
  }

  paymentFormSlideOutContent() {
    const { online, auth, organizationStat } = this.props;
    const { paymentFormId, slideOutAction, showSlideOut } = this.state;

    const paymentForm = this.indexData?.payment_form?.[paymentFormId];

    return (
      <LocalSlideOut open={showSlideOut} extraClasses={["create-payment-form"]}>
        <CreatePaymentForm
          auth={auth}
          online={online}
          action={slideOutAction}
          paymentForm={paymentForm}
          afterSave={this.afterSave}
          organizationStat={organizationStat}
          closeCreatePaymentFormSlideOut={this.closeSlideOut}
        />
      </LocalSlideOut>
    );
  }

  openPaymentFormSlideOut(id, action = "create") {
    this.updateState({
      paymentFormId: id,
      showSlideOut: true,
      slideOutAction: action
    });
  }

  closeSlideOut() {
    this.updateState({
      paymentFormId: null,
      showSlideOut: false,
      slideOutAction: null
    });
  }

  updateState(data) {
    this.setState(
      produce((draft) => {
        if (data.params && data.validFilters) {
          this.clearSwrPages(this.baseUrl, data.params);
          draft.params = data.params;
        }

        if (data.openEmbedPaymentFormModalFor !== undefined) {
          draft.openEmbedPaymentFormModalFor = data.openEmbedPaymentFormModalFor;
        }

        if (data.updating !== undefined) {
          draft.updating = data.updating;
        }

        if (data.paymentFormId !== undefined) {
          draft.paymentFormId = data.paymentFormId;
        }

        if (data.slideOutAction !== undefined) {
          draft.slideOutAction = data.slideOutAction;
        }

        if (data.showSlideOut !== undefined) {
          draft.showSlideOut = data.showSlideOut;
        }
      })
    );
  }

  triggerDelete(id) {
    const { updatePrompt, online } = this.props;
    const paymentForm = this.indexData.payment_form[id];
    updatePrompt({
      open: true,
      headerText: "Delete payment form",
      disableWith: online ? undefined : "Yes",
      callback: () => this.destroyPaymentForm(id),
      message: `You will no longer be able to charge customers via ${paymentForm.attributes.name} payment form. Proceed?`
    });
  }

  destroyPaymentForm(id) {
    const { online, updatePrompt, organizationStat, destroyPaymentForm, updateOrganizationStat } = this.props;
    if (!online) return;

    dispatchOtherReplay(this.destroyPaymentForm, id);

    destroyPaymentForm(id).then(() => {
      const payload = {
        payment_forms_count: organizationStat.payment_forms_count - 1
      };

      updateOrganizationStat(payload);
      this.onPaymentFormDelete(id);
      updatePrompt({ open: false });
    });
  }

  async update(params) {
    const { updatePaymentForm, online } = this.props;
    if (!online) return;

    this.updateState({ updating: params.id });

    dispatchOtherReplay(this.update, params);

    updatePaymentForm(params)
      .then((response) => {
        this.onPaymentFormAdd(response);
      })
      .finally(() => {
        this.updateState({ updating: null });
      });
  }

  openEmbedPaymentFormModal(id) {
    this.updateState({ openEmbedPaymentFormModalFor: id });
  }

  closeEmbedPaymentFormModal() {
    this.updateState({ openEmbedPaymentFormModalFor: null });
  }

  fetchOn() {
    if (this.canViewPaymentForms) return true;

    throw new Error("cannot view payment forms");
  }

  renderEmbedModal() {
    const { online } = this.props;
    const { openEmbedPaymentFormModalFor } = this.state;
    const paymentForm = this.indexData?.payment_form?.[openEmbedPaymentFormModalFor];
    if (!paymentForm) return "";

    return (
      <DistroModal open modalClass="embed-form-modal relay-modal" closeModal={this.closeEmbedPaymentFormModal}>
        <EmbedPaymentForm
          online={online}
          paymentForm={paymentForm}
          closeEmbedPaymentFormModal={this.closeEmbedPaymentFormModal}
        />
      </DistroModal>
    );
  }

  renderPaymentFormRow(index) {
    const paymentForm = this.indexData.payment_form[this.paymentFormIds[index]];
    const { attributes } = paymentForm;
    const customers = attributes.last_three_transaction_ids.map((id) => {
      return this.indexData.transaction[id].attributes.card_details.name;
    });
    const { updating } = this.state;
    return (
      <div key={paymentForm.id} className={`item-block${attributes.disabled ? " disabled" : ""}`}>
        <a className="item-body">
          <div className="level">
            <div className="level-left">
              <div className="level-item item-icon">
                <img src="https://img.icons8.com/ultraviolet/40/000000/price-tag.png" />
              </div>
              <div className="level-item item-details">
                <h6 className="item-name">{attributes.name}</h6>
                <p className="item-date-created">
                  Created: <span>{formatTableDate(attributes.created_at)}</span>
                </p>
              </div>
              {customers.length ? (
                <div className="level-item item-stats">
                  <div className="stat-number">
                    <div className="item-clients">
                      {customers.map((email, index) => (
                        <Image className="item-client" key={`${email}-${index}`} src={avatar1Image} />
                      ))}
                      {attributes.transactions_count > 3 ? (
                        <div className="item-client-count">{`+${attributes.transactions_count - 3}`}</div>
                      ) : (
                        ""
                      )}
                    </div>
                  </div>
                  <div className="stat-type">{pluralize("Customer", customers.length)}</div>
                </div>
              ) : (
                ""
              )}
            </div>
            <div className="level-right">
              <div className="d item-stats">
                <div className="stat-number">{attributes.views_count}</div>
                <div className="stat-type">Total Views</div>
              </div>
              <div className="level-item item-stats">
                <div className="stat-number">{attributes.items_count}</div>
                <div className="stat-type">Items</div>
              </div>
              <div className="level-item item-stats">
                <div className="stat-number">{attributes.submissions_count}</div>
                <div className="stat-type">Submissions</div>
              </div>
              <div className="level-item item-stats">
                <div className="stat-number">{`${numberWithCommas(attributes.total_revenue / 100.0)}`}</div>
                <div className="stat-type">Total Revenue</div>
              </div>
            </div>
          </div>
        </a>
        <div className="item-footer">
          <div className="level">
            <div className="level-left">
              <div className="level-item">
                <button type="button" className="button is-small is-outlined" disabled={attributes.disabled}>
                  Add Rule
                </button>
              </div>
              <div className="level-item">
                <button
                  type="button"
                  className="button is-small is-outlined"
                  disabled={attributes.disabled}
                  onClick={() => this.openEmbedPaymentFormModal(paymentForm.id)}
                >
                  Embed Form
                </button>
              </div>
              <div className="level-item">
                <a
                  href={`/payment-widget?token=${attributes.token}&preview=true`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button type="button" className="button is-small is-outlined" disabled={attributes.disabled}>
                    Preview Form
                  </button>
                </a>
              </div>
            </div>
            <div className="level-right">
              {this.canEditPaymentForms && (
                <>
                  <div className="level-item">
                    <button
                      type="button"
                      disabled={updating === paymentForm.id}
                      className="button is-small is-outlined"
                      onClick={() =>
                        this.update({
                          id: paymentForm.id,
                          payment_form: {
                            disabled: !attributes.disabled
                          }
                        })
                      }
                    >
                      {attributes.disabled ? "Enable" : "Disable"}
                    </button>
                  </div>
                  <div className="level-item">
                    <button
                      type="button"
                      className="button is-small is-outlined"
                      disabled={attributes.disabled}
                      onClick={() => {
                        if (!attributes.disabled) this.openPaymentFormSlideOut(paymentForm.id, "edit");
                      }}
                    >
                      Edit
                    </button>
                  </div>
                </>
              )}
              {this.canCreatePaymentForms && (
                <div className="level-item">
                  <button
                    type="button"
                    className="button is-small is-outlined"
                    disabled={attributes.disabled}
                    onClick={() => {
                      if (!attributes.disabled) this.openPaymentFormSlideOut(paymentForm.id);
                    }}
                  >
                    Duplicate
                  </button>
                </div>
              )}
              {this.canDeletePaymentForms && (
                <div className="level-item">
                  <button
                    type="button"
                    className="button is-small is-outlined"
                    disabled={attributes.disabled}
                    onClick={() => {
                      if (!attributes.disabled) {
                        this.triggerDelete(paymentForm.id);
                      }
                    }}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  renderSkeleton(rows = 5) {
    return <RowSkeleton rows={rows} />;
  }

  renderEmptyState() {
    return <EmptyState type="payment-form" />;
  }

  render() {
    const { params } = this.state;
    const { getPaymentForms, auth, online } = this.props;
    this.canCreatePaymentForms = checkMemberCan({
      auth,
      actions: CREATE_ACTIONS
    });
    this.canDeletePaymentForms = checkMemberCan({
      auth,
      actions: DELETE_ACTIONS
    });
    this.canEditPaymentForms = checkMemberCan({ auth, actions: EDIT_ACTIONS });
    this.canViewPaymentForms = checkMemberCan({ auth, actions: VIEW_ACTIONS });

    this.generateUrl();

    return (
      <>
        {this.renderEmbedModal()}
        {this.paymentFormSlideOutContent()}
        <section className="dashboard-wrapper">
          <Header auth={auth} online={online} title="Payment Forms" />
          <section className="dashboard-body">
            <section className="tab-content-wrapper is-opened">
              <PaymentFormHeader
                auth={auth}
                online={online}
                pageKey={this.pageKey}
                onChange={this.updateState}
                openCreateSlideOut={this.openPaymentFormSlideOut}
              />
              <div className="item-block-wrapper">
                <WithSwrPages
                  auth={auth}
                  online={online}
                  params={params}
                  onData={this.onData}
                  fetchOn={this.fetchOn}
                  baseUrl={this.baseUrl}
                  resource="payment_form"
                  fetcher={getPaymentForms}
                  setCallbacks={this.setActionCallbacks}
                >
                  {({ loadMore, isLoadingMore, isReachingEnd }) => (
                    <ItemsTable
                      loadMore={loadMore}
                      loading={isLoadingMore}
                      isReachingEnd={isReachingEnd}
                      skeleton={this.renderSkeleton}
                      contentIds={this.paymentFormIds}
                      loaderRef={this.infiniteLoaderRef}
                      noContentRenderer={this.renderEmptyState}
                      renderContentRow={this.renderPaymentFormRow}
                    />
                  )}
                </WithSwrPages>
              </div>
            </section>
          </section>
        </section>
      </>
    );
  }
}

PaymentForms.propTypes = {
  online: PropTypes.bool.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  getPaymentForms: PropTypes.func.isRequired,
  updatePaymentForm: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  destroyPaymentForm: PropTypes.func.isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  updatePrompt,
  getPaymentForms,
  updatePaymentForm,
  destroyPaymentForm,
  updateOrganizationStat
})(PaymentForms);
