import dayjs from "dayjs";
import produce from "immer";
import autoBind from "auto-bind";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Component } from "react";
import { withRouter } from "next/router";
import { CopyToClipboard } from "react-copy-to-clipboard";

import pluralize from "pluralize";
import Header from "../../common/header";
import getPath from "../../../config/url";
// import AdminReport from "../../admin/reports";
import getModel from "../../../config/modelMap";
import { tableRowHeight } from "../../../lib/object";
import withCheckboxes from "../../hocs/withCheckboxes";
import { formatTableDate } from "../../../lib/dateUtil";
import Checkbox from "../../../components/inputs/checkbox";
import WhiteLabelSlideOut from "./whiteLabelSlideOut/show";
import OverrideSlideOut from "../../admin/overrideSlideOut";
import showPartner from "../../../actions/partners/showPartner";
import makeGetReversedIds from "../../../selectors/reversedIds";
import WithSwrPages from "../../../components/swr/withSwrPages";
import QueryFilter from "../../../components/queryBuilder/queryFilter";
import LocalSlideOut from "../../../components/slideOut/localSlideOut";
import GroupedTable from "../../../components/infiniteLoader/groupedTable";

const filterParams = { page: "partner_show" };
const partnerAccountsPath = getPath("partnerAccountsPath").href;
const onPartnerAccountsPath = (pathname) => pathname === partnerAccountsPath;

class ShowPartner extends Component {
  constructor(props) {
    super(props);
    this.baseUrl = "";
    this.groupCounts = [];
    this.organizationIds = [];
    this.getReversedIds = makeGetReversedIds();
    this.title = onPartnerAccountsPath(props.router.pathname) ? "Closed Accounts" : null;
    this.state = {
      params: {},
      organizationId: null,
      showOverrideSlideOut: false,
      showWhiteLabelSlideOut: false
    };
    autoBind(this);
  }

  updateState(data) {
    this.setState(
      produce((draft) => {
        if (data.params && data.validFilters) {
          this.clearSwrPages(this.baseUrl, data.params);
          draft.params = data.params;
        }

        if (data.showOverrideSlideOut !== undefined) {
          draft.showOverrideSlideOut = data.showOverrideSlideOut;
        }

        if (data.showWhiteLabelSlideOut !== undefined) {
          draft.showWhiteLabelSlideOut = data.showWhiteLabelSlideOut;
        }

        if (data.organizationId !== undefined) {
          draft.organizationId = data.organizationId;
        }
      })
    );
  }

  closeOverrideSlideOut() {
    this.updateState({ showOverrideSlideOut: false, organizationId: null });
  }

  openOverrideSlideOut(id) {
    this.updateState({ showOverrideSlideOut: true, organizationId: id });
  }

  closeWhiteLabelSlideOut() {
    this.updateState({ showWhiteLabelSlideOut: false });
  }

  openWhiteLabelSlideOut() {
    this.updateState({ showWhiteLabelSlideOut: true });
  }

  onData(data) {
    const { setPartner, router, partner } = this.props;
    if (data.partner) {
      if (!partner) setPartner(data.partner[router.query.id]);
    }
    this.indexData = data;
    this.organizationIds = this.getReversedIds(data.organization);
  }

  setGroupCounts() {
    if (!this.organizationIds.length && this.groupCounts.length) {
      this.groupCounts = [];
    } else if (this.organizationIds.length && this.groupCounts[0] !== this.organizationIds.length) {
      this.groupCounts = [this.organizationIds.length];
    }
  }

  setActionCallbacks({ onAdd, onDelete, clearSwrPages }) {
    this.onAdd = onAdd;
    this.onDelete = onDelete;
    this.clearSwrPages = clearSwrPages; // for filters
  }

  setTitleAndLinkAndType() {
    // Ensure this runs only once
    const { partner } = this.props;
    if (this.isWhiteLabel === undefined && partner) {
      this.link = partner.attributes.link;
      this.title = this.title || partner.attributes.name;
      this.isWhiteLabel = partner.attributes.partner_type === "white_label";
    }
  }

  onCopy() {
    alert("Copied.. use toastr");
  }

  handleSelectAll(e) {
    const { handleSelectAll } = this.props;
    handleSelectAll(e, this.organizationIds);
  }

  handleCheckBoxChange(e) {
    const { handleCheckBoxChange } = this.props;
    handleCheckBoxChange(e, this.organizationIds);
  }

  renderOrganizationHeader() {
    const { selectAll } = this.props;
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">
            <Checkbox name="all" checked={selectAll} onChange={this.handleSelectAll} />
          </div>
          <div className="table-cell">Company</div>
          <div className="table-cell">Size</div>
          <div className="table-cell">Contact Name</div>
          <div className="table-cell">Email</div>
          <div className="table-cell">Phone</div>
          <div className="table-cell">Signup Date</div>
          <div className="table-cell">Total Logins</div>
          <div className="table-cell">Last Login</div>
          <div className="table-cell">Num. of Users</div>
          <div className="table-cell">Avg. MRR</div>
          <div className="table-cell">Team inbox</div>
          <div className="table-cell">Campaigns and sequences</div>
          <div className="table-cell">Voice</div>
          <div className="table-cell">Numbers</div>
          <div className="table-cell">Inbound SMS</div>
          <div className="table-cell">Outbound SMS</div>
          <div className="table-cell">Call recording/minute</div>
          <div className="table-cell">Call/voicemail transcription</div>
          <div className="table-cell">Call barging</div>
          <div className="table-cell">Conference</div>
          <div className="table-cell">Number enrichment</div>
          <div className="table-cell">Email enrichment</div>
          <div className="table-cell">Billing start date</div>
          <div className="table-cell">Billing type</div>
          <div className="table-cell">Next invoice due date</div>
          <div className="table-cell">Monthly contract value (MCV)</div>
          <div className="table-cell">Annual contract value (ACV)</div>
        </div>
      </div>
    );
  }

  getPlans(organizationId) {
    const plans = {};
    const {
      attributes: { active_platform_plan_ids }
    } = this.indexData.organization[organizationId];
    active_platform_plan_ids.forEach((platform_plan_id) => {
      const {
        attributes: { subscription_tier_billable_platform_product_id, quantity }
      } = this.indexData.platform_plan[platform_plan_id];
      if (subscription_tier_billable_platform_product_id) {
        const {
          attributes: { billable_id, billable_type, subscription_tier_id }
        } = this.indexData.subscription_tier_billable_platform_product[subscription_tier_billable_platform_product_id];
        if (billable_type === getModel("platformFeatureGroup")) {
          const {
            attributes: { key }
          } = this.indexData.platform_feature_group[billable_id];
          const {
            attributes: { name }
          } = this.indexData.subscription_tier[subscription_tier_id];
          plans[key] = { name, seats: quantity };
        }
      }
    });
    return plans;
  }

  renderOrganizationRow(index) {
    const { selectAll, checkedItems, auth } = this.props;
    const organization = this.indexData.organization[this.organizationIds[index]];
    const plans = this.getPlans(organization.id);
    const { id, attributes } = organization;
    const {
      attributes: { members_count, numbers_count, logins_count, last_login_at }
    } = this.indexData.organization_stat[attributes.organization_stat_id];

    return (
      <div className="table-row" key={id}>
        <div className="table-cell">
          <Checkbox
            _index={index}
            name={organization.id}
            onChange={this.handleCheckBoxChange}
            checked={checkedItems.get(organization.id) || selectAll}
          />
        </div>
        <div
          className="table-cell"
          onClick={() => {
            if (auth.user.attributes.role === "admin") {
              this.openOverrideSlideOut(organization.id);
            }
          }}
        >
          {attributes.name}
        </div>
        <div className="table-cell">{attributes.org_size}</div>
        <div className="table-cell">{this.indexData.member[attributes.oldest_admin_id].attributes.name}</div>
        <div className="table-cell">{this.indexData.member[attributes.oldest_admin_id].attributes.email}</div>
        <div className="table-cell">{this.indexData.member[attributes.oldest_admin_id].attributes.phone_number}</div>
        <div className="table-cell">{dayjs(attributes.created_at).format("MM/DD/YYYY")}</div>
        <div className="table-cell">{logins_count}</div>
        <div className="table-cell">{formatTableDate(last_login_at)}</div>
        <div className="table-cell">{members_count}</div>
        <div className="table-cell">---</div>
        <div className="table-cell">
          {`${plans.team_inbox.name} plan - ${pluralize("seat", plans.team_inbox.seats, true)}`}
        </div>
        <div className="table-cell">
          {`${plans.campaigns_and_sequences.name} plan - ${pluralize(
            "seat",
            plans.campaigns_and_sequences.seats,
            true
          )}`}
        </div>
        <div className="table-cell">{`${plans.voice.name} plan - ${pluralize("seat", plans.voice.seats, true)}`}</div>
        <div className="table-cell">{numbers_count}</div>
        <div className="table-cell">---</div>
        <div className="table-cell">---</div>
        <div className="table-cell">---</div>
        <div className="table-cell">---</div>
        <div className="table-cell">---</div>
        <div className="table-cell">---</div>
        <div className="table-cell">---</div>
        <div className="table-cell">---</div>
        <div className="table-cell">---</div>
        <div className="table-cell">---</div>
        <div className="table-cell">---</div>
        <div className="table-cell">---</div>
        <div className="table-cell">---</div>
      </div>
    );
  }

  renderOverrideSlideOut() {
    const { showOverrideSlideOut, organizationId } = this.state;
    if (!organizationId) return "";

    const { auth, online, router } = this.props;
    const organization = this.indexData.organization[organizationId];
    return (
      <LocalSlideOut open={showOverrideSlideOut} extraClasses={["profile-details", "for-org-details"]}>
        <OverrideSlideOut
          auth={auth}
          online={online}
          onAdd={this.onAdd}
          organization={organization}
          partnerId={router.query.id}
          closeSlideOut={this.closeOverrideSlideOut}
        />
      </LocalSlideOut>
    );
  }

  renderWhiteLabelSlideOut() {
    const { showWhiteLabelSlideOut } = this.state;

    const { auth, online, router } = this.props;
    return (
      <LocalSlideOut open={showWhiteLabelSlideOut} extraClasses={["slideout", "create-item", "opened"]}>
        <WhiteLabelSlideOut
          auth={auth}
          online={online}
          onUpdate={this.onAdd}
          closeSlideOut={this.closeWhiteLabelSlideOut}
          partner={this.indexData?.partner?.[router.query.id]}
        />
      </LocalSlideOut>
    );
  }

  generateData() {
    const { auth, router } = this.props;

    if (this.baseUrl === "" && auth.organization?.id) {
      const admin = auth.user?.attributes?.role === "admin";
      this.baseUrl = admin
        ? getPath("adminPartnerShowPath", {
            id: router.query.id
          }).as
        : getPath("partnerAccountsPath", {
            organization_id: auth.organization.id
          }).as;
    }
  }

  render() {
    const { auth, checkedItems, showPartner, online } = this.props;
    const { params } = this.state;

    this.generateData();
    this.setTitleAndLinkAndType();

    return (
      <>
        {this.renderOverrideSlideOut()}
        {this.renderWhiteLabelSlideOut()}
        <section className="dashboard-wrapper">
          <Header title={this.title} auth={auth} />
          <section className="dashboard-body">
            <section className="reports tab-content-wrapper is-opened">
              <section className="table-options-wrapper">
                <div className="table-options-group level">
                  <div className="level-left filters-section">
                    <QueryFilter auth={auth} online={online} params={filterParams} onChange={this.updateState} />
                  </div>
                  {/* TODO skeleton would work here????*/}
                  <div className="level-right">
                    <div className="level-item">
                      <button className="button is-outlined" onClick={this.openWhiteLabelSlideOut}>
                        Manage pricing
                      </button>
                    </div>
                    {this.isWhiteLabel === false ? (
                      <div className="level-item">
                        <div className="url-wrapper">{this.link}</div>
                        <CopyToClipboard text={this.link} onCopy={this.onCopy}>
                          <button type="button" className="copy-url button is-link">
                            Copy
                          </button>
                        </CopyToClipboard>
                      </div>
                    ) : (
                      ""
                    )}
                  </div>
                </div>
              </section>
              {/* <AdminReport /> */}
              <div className="table-wrapper">
                <div className="table fixed-width x-scroll is-fullwidth is-hoverable">
                  <div className="table-body">
                    <WithSwrPages
                      auth={auth}
                      params={params}
                      online={online}
                      onData={this.onData}
                      fetcher={showPartner}
                      baseUrl={this.baseUrl}
                      resource="organization"
                      setCallbacks={this.setActionCallbacks}
                    >
                      {({ loadMore, isLoadingMore, isReachingEnd }) => {
                        this.setGroupCounts();
                        return (
                          <GroupedTable
                            loadMore={loadMore}
                            loading={isLoadingMore}
                            isReachingEnd={isReachingEnd}
                            groupCounts={this.groupCounts}
                            fixedItemHeight={tableRowHeight}
                            contentIds={this.organizationIds}
                            skeleton={() => <div>skeleton</div>} // TODO remove/replace this with function
                            groupContent={this.renderOrganizationHeader}
                            renderContentRow={this.renderOrganizationRow}
                          />
                        );
                      }}
                    </WithSwrPages>
                  </div>
                </div>
              </div>
              {/* Table Wrapper End */}
            </section>
          </section>
          {/* Actions Bar Starts */}
          {checkedItems.size > 0 && (
            <section className="actions-bar">
              <div className="level">
                <div className="level-left">
                  <div className="level-item">
                    <button type="button" className="button is-link" disabled={checkedItems.size > 1}>
                      Message
                    </button>
                  </div>
                  <div className="level-item">
                    <button type="button" className="button is-outlined">
                      Add to Campaign
                    </button>
                  </div>
                  <div className="level-item selection">1 of 57,000 selected</div>
                </div>
              </div>
            </section>
          )}
          {/* Actions Bar Ends */}
        </section>
      </>
    );
  }
}

ShowPartner.defaultProps = {
  partner: null
};

ShowPartner.propTypes = {
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  partner: PropTypes.instanceOf(Object),
  setPartner: PropTypes.func.isRequired,
  showPartner: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired
};

export default withCheckboxes(
  withRouter(
    connect(null, {
      showPartner
    })(ShowPartner)
  )
);
