import produce from "immer";
import autoBind from "auto-bind";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Component, createRef } from "react";

import pluralize from "pluralize";
import ItemHeader from "./header";
import Header from "../common/header";
import getPath from "../../config/url";
import CreateItem from "./slideout/show";
import Image from "../../components/image";
import EmptyState from "../../components/empty";
import { numberWithCommas } from "../../lib/number";
import getItems from "../../actions/items/getItems";
import { formatTableDate } from "../../lib/dateUtil";
import { checkMemberCan } from "../common/can/member";
import { dispatchOtherReplay } from "../../lib/object";
import updateItem from "../../actions/items/updateitem";
import avatar1Image from "../../public/images/avatar1.jpg";
import updateStatus from "../../actions/items/updateStatus";
import WithSwrPages from "../../components/swr/withSwrPages";
import updatePrompt from "../../actions/prompt/updatePrompt";
import makeGetReversedIds from "../../selectors/reversedIds";
import postActions from "../../lib/notifications/postActions";
import LocalSlideOut from "../../components/slideOut/localSlideOut";
import ItemsTable from "../../components/infiniteLoader/itemsTable";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import RowSkeleton from "../../components/skeletons/products/indexRows";
import { EDIT_ITEMS, READ_ITEMS, CREATE_ITEMS, DELETE_ITEMS } from "../../config/ability/constants";
import updateOrganizationStat from "../../actions/reports/organizationStats/updateOrganizationStat";

const VIEW_ACTIONS = [READ_ITEMS];
const EDIT_ACTIONS = [EDIT_ITEMS];
const CREATE_ACTIONS = [CREATE_ITEMS];
const DELETE_ACTIONS = [DELETE_ITEMS];

// ToDo ensure user cannot create items there is a connected stripe account...using permissions

class Items extends Component {
  constructor(props) {
    super(props);
    this.itemIds = [];
    this.baseUrl = "";
    this.pageKey = "items_index";
    this.state = {
      params: {},
      itemId: null,
      updating: null,
      showSlideOut: false,
      slideOutAction: null
    };
    this.infiniteLoaderRef = createRef();
    this.getReversedIds = makeGetReversedIds();
    autoBind(this);
  }

  componentDidUpdate() {
    const { showSlideOut } = this.state;
    if (!this.canCreateItems && showSlideOut) {
      this.updateState({ showSlideOut: false });
    }
  }

  onData(data) {
    this.itemIds = this.getReversedIds(data.item);
    this.indexData = data;
  }

  setActionCallbacks({ onAdd, onDelete, clearSwrPages }) {
    this.onItemAdd = onAdd;
    this.onItemDelete = onDelete;
    this.clearSwrPages = clearSwrPages;
  }

  generateUrl() {
    const { auth } = this.props;
    if (this.baseUrl === "" && auth.organization?.id) {
      this.baseUrl = getPath("itemsPath", {
        organization_id: auth.organization.id
      }).as;
    }
  }

  update(item) {
    const { updateItem, online } = this.props;
    if (!online) return;

    this.updateState({ updating: item.id });

    dispatchOtherReplay(this.update, item);

    updateItem({ id: item.id, item }).then((response) => {
      this.onItemAdd(response);
      this.updateState({ updating: null });
    });
  }

  updateStatus(item) {
    const { online, updateStatus, updatePrompt, organizationStat, updateOrganizationStat } = this.props;
    if (!online) return;

    const params = {
      id: item.id,
      status: item.attributes.status === "active" ? "archived" : "active"
    };
    dispatchOtherReplay(this.updateStatus, item);

    updateStatus(params).then(() => {
      updateOrganizationStat({
        items_count: params.status === "archived" ? organizationStat.items_count - 1 : organizationStat.items_count + 1
      });
      this.onItemDelete(item.id);
      updatePrompt({ open: false });
    });
  }

  triggerUpdateStatus(id) {
    const { updatePrompt } = this.props;
    const item = this.indexData.item[id];
    updatePrompt({
      open: true,
      headerText: "Archive item",
      callback: () => this.updateStatus(item),
      message: `${item.attributes.status === "active" ? "Archive" : "Un-archive"} ${item.attributes.name}?`
    });
  }

  afterSave(response, scrollToTop = false) {
    this.onItemAdd(response);
    if (scrollToTop) {
      const { auth } = this.props;
      this.infiniteLoaderRef.current.scrollToIndex(0);
      const { openToastr } = this.props;
      openToastr(postActions({ auth, actionKey: "afterCreateItem" }));
    }
  }

  updateState(data) {
    this.setState(
      produce((draft) => {
        if (data.params && data.validFilters) {
          this.clearSwrPages(this.baseUrl, data.params);
          draft.params = data.params;
        }

        if (data.updating !== undefined) {
          draft.updating = data.updating;
        }

        if (data.itemId !== undefined) {
          draft.itemId = data.itemId;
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

  openCreateItemSlideOut(id, action = "create") {
    this.updateState({
      itemId: id,
      showSlideOut: true,
      slideOutAction: action
    });
  }

  closeSlideOut() {
    this.updateState({
      itemId: null,
      showSlideOut: false,
      slideOutAction: null
    });
  }

  renderSkeleton(rows = 5) {
    return <RowSkeleton rows={rows} />;
  }

  renderEmptyState() {
    return <EmptyState type="item" />;
  }

  renderItemRow(index) {
    const item = this.indexData.item[this.itemIds[index]];
    const { attributes } = item;
    const customers = attributes.last_three_transaction_ids.map((id) => {
      return this.indexData.transaction[id].attributes.card_details.name;
    });
    const { updating } = this.state;
    const archived = attributes.status === "archived";
    const disableButton = attributes.disabled || updating === item.id;
    return (
      <div key={item.id} className={`item-block${attributes.disabled || archived ? " disabled" : ""}`}>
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
                        <Image key={index} className="item-client" src={avatar1Image} alt="" />
                      ))}
                      {attributes.item_transactions_count > 3 ? (
                        <div className="item-client-count">{`+${attributes.item_transactions_count - 3}`}</div>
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
              <div className="level-item item-stats">
                <div className="stat-number">{attributes.item_transactions_count}</div>
                <div className="stat-type">Total Sales</div>
              </div>
              <div className="level-item item-stats">
                <div className="stat-number">{`${numberWithCommas(attributes.total_revenue / 100.0)}`}</div>
                <div className="stat-type">Total Revenue</div>
              </div>
              <div className="level-item item-stats">
                <div className="stat-number">{`${numberWithCommas(attributes.total_refunds / 100.0)}`}</div>
                <div className="stat-type">Refunds</div>
              </div>
            </div>
          </div>
        </a>
        <div className="item-footer">
          <div className="level">
            <div className="level-left">
              <div className="level-item">
                <button type="button" disabled={archived || disableButton} className="button is-small is-outlined">
                  Add Rule
                </button>
              </div>
              {this.canEditItems && (
                <>
                  <div className="level-item">
                    <button
                      type="button"
                      onClick={() =>
                        this.update({
                          id: item.id,
                          disabled: !attributes.disabled
                        })
                      }
                      className="button is-small is-outlined"
                      disabled={archived || updating === item.id}
                    >
                      {attributes.disabled ? "Enable" : "Disable"}
                    </button>
                  </div>
                  <div className="level-item">
                    <button
                      type="button"
                      className="button is-small is-outlined"
                      disabled={archived || disableButton}
                      onClick={() => {
                        this.openCreateItemSlideOut(item.id, "edit");
                      }}
                    >
                      Edit
                    </button>
                  </div>
                </>
              )}
            </div>
            <div className="level-right">
              {this.canCreateItems && (
                <div className="level-item">
                  <button
                    type="button"
                    className="button is-small is-outlined"
                    disabled={archived || disableButton}
                    onClick={() => {
                      this.openCreateItemSlideOut(item.id);
                    }}
                  >
                    Duplicate
                  </button>
                </div>
              )}
              {this.canDeleteItems && (
                <div className="level-item">
                  <button
                    type="button"
                    onClick={() => {
                      this.triggerUpdateStatus(item.id);
                    }}
                    disabled={updating === item.id}
                    className="button is-small is-outlined"
                  >
                    {archived ? "Un-archive" : "Archive"}
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  fetchOn() {
    const { auth } = this.props;
    if (checkMemberCan({ auth, actions: VIEW_ACTIONS })) return true;

    throw new Error("cannot view items");
  }

  render() {
    const { params, itemId, slideOutAction, showSlideOut } = this.state;

    const { getItems, auth, online, organizationStat } = this.props;

    const item = this.indexData?.item?.[itemId];
    this.canEditItems = checkMemberCan({ auth, actions: EDIT_ACTIONS });
    this.canCreateItems = checkMemberCan({ auth, actions: CREATE_ACTIONS });
    this.canDeleteItems = checkMemberCan({ auth, actions: DELETE_ACTIONS });

    this.generateUrl();

    return (
      <>
        <LocalSlideOut open={showSlideOut} extraClasses={["create-item"]}>
          <CreateItem
            auth={auth}
            item={item}
            online={online}
            action={slideOutAction}
            afterSave={this.afterSave}
            organizationStat={organizationStat}
            closeCreateItemSlideOut={this.closeSlideOut}
          />
        </LocalSlideOut>
        <section className="dashboard-wrapper">
          <Header auth={auth} online={online} title="Items" />
          <section className="dashboard-body">
            <section className="tab-content-wrapper is-opened">
              <ItemHeader
                auth={auth}
                online={online}
                pageKey={this.pageKey}
                onChange={this.updateState}
                canCreate={this.canCreateItems}
                openCreateSlideOut={this.openCreateItemSlideOut}
              />
              <div className="item-block-wrapper">
                <WithSwrPages
                  auth={auth}
                  online={online}
                  params={params}
                  resource="item"
                  fetcher={getItems}
                  onData={this.onData}
                  fetchOn={this.fetchOn}
                  baseUrl={this.baseUrl}
                  setCallbacks={this.setActionCallbacks}
                >
                  {({ loadMore, isLoadingMore, isReachingEnd }) => (
                    <ItemsTable
                      loadMore={loadMore}
                      loading={isLoadingMore}
                      contentIds={this.itemIds}
                      isReachingEnd={isReachingEnd}
                      skeleton={this.renderSkeleton}
                      loaderRef={this.infiniteLoaderRef}
                      renderContentRow={this.renderItemRow}
                      noContentRenderer={this.renderEmptyState}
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

Items.propTypes = {
  online: PropTypes.bool.isRequired,
  getItems: PropTypes.func.isRequired,
  updateItem: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  updateStatus: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateOrganizationStat: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  getItems,
  updateItem,
  openToastr,
  updateStatus,
  updatePrompt,
  updateOrganizationStat
})(Items);
