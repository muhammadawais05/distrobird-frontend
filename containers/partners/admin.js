import produce from "immer";
import Link from "next/link";
import autoBind from "auto-bind";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Component, createRef } from "react";

import Header from "../common/header";
import getPath from "../../config/url";
import TableDropdown from "./tableDropdown";
import CreatePartner from "./slideout/index";
import { tableRowHeight } from "../../lib/object";
import withCheckboxes from "../hocs/withCheckboxes";
import Checkbox from "../../components/inputs/checkbox";
import WithSwrPages from "../../components/swr/withSwrPages";
import makeGetReversedIds from "../../selectors/reversedIds";
import LocalSlideOut from "../../components/slideOut/localSlideOut";
import getAdminPartners from "../../actions/partners/getAdminPartners";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import { partnerTypeOptionsObject } from "../../lib/resourceUtil/partners";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";

const baseUrl = getPath("adminPartnersPath").as;

// TODO plug in actions bar actions

class AdminPartner extends Component {
  constructor(props) {
    super(props);
    this.partnerIds = [];
    this.groupCounts = [];
    this.infiniteLoaderRef = createRef();
    this.state = { showSlideOut: false };
    this.getReversedIds = makeGetReversedIds();
    autoBind(this);
  }

  setActionCallbacks({ onAdd }) {
    this.onPartnerAdd = onAdd;
  }

  onData(data) {
    this.indexData = data;
    this.partnerIds = this.getReversedIds(data.partner);
  }

  setGroupCounts() {
    if (!this.partnerIds.length && this.groupCounts.length) {
      this.groupCounts = [];
    } else if (this.partnerIds.length && this.groupCounts[0] !== this.partnerIds.length) {
      this.groupCounts = [this.partnerIds.length];
    }
  }

  handleSelectAll(e) {
    const { handleSelectAll } = this.props;
    handleSelectAll(e, this.partnerIds);
  }

  handleCheckBoxChange(e) {
    const { handleCheckBoxChange } = this.props;
    handleCheckBoxChange(e, this.partnerIds);
  }

  afterCreatePartner(data) {
    this.onPartnerAdd(data);
    if (this.selectedPartnerId) this.infiniteLoaderRef.current.scrollToIndex(0);
  }

  setPartnerId = (partnerId) => {
    this.selectedPartnerId = partnerId;
  };

  toggleCreatePartnerSlideOut() {
    this.setPartnerId(undefined);
    this.setState(
      produce((draft) => {
        draft.showSlideOut = true;
      })
    );
  }

  triggerPartnerEdit() {
    this.setState(
      produce((draft) => {
        draft.showSlideOut = true;
      })
    );
  }

  removeLogo() {
    //
  }

  renderPartnerHeader() {
    const { selectAll } = this.props;

    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">
            <Checkbox name="all" checked={selectAll} onChange={this.handleSelectAll} />
          </div>
          <div className="table-cell">Company</div>
          <div className="table-cell">Industry</div>
          <div className="table-cell">Partner Type</div>
          <div className="table-cell">Location</div>
          <div className="table-cell">Deals per Month</div>
          <div className="table-cell">Deals to Date</div>
          <div className="table-cell">Avg. Deal Value</div>
          <div className="table-cell">Approved</div>
          <div className="table-cell">Actions</div>
        </div>
      </div>
    );
  }

  renderPartnerRow(index) {
    const { selectAll, checkedItems } = this.props;
    const partner = this.indexData.partner[this.partnerIds[index]];
    const { id, attributes } = partner;

    return (
      <div className="table-row" key={id}>
        <div className="table-cell">
          <Checkbox
            _index={index}
            name={partner.id}
            onChange={this.handleCheckBoxChange}
            checked={checkedItems.get(partner.id) || selectAll}
          />
        </div>
        <div className="table-cell">
          <Link {...getPath("adminPartnerShowPath", { id: partner.id })}>
            <a>{attributes.name}</a>
          </Link>
        </div>
        <div className="table-cell">{attributes.industry}</div>
        <div className="table-cell">{partnerTypeOptionsObject[attributes.partner_type].label}</div>
        <div className="table-cell">{attributes.country}</div>
        <div className="table-cell">3,342</div>
        <div className="table-cell">892,234,342</div>
        <div className="table-cell">$624,825</div>
        <div className="table-cell">{attributes.approved ? "Yes" : "No"}</div>
        <div className="table-cell has-options">
          <TableDropdown
            id={partner.id}
            setPartnerId={this.setPartnerId}
            triggerPartnerEdit={this.triggerPartnerEdit}
          />
        </div>
      </div>
    );
  }

  renderSkeleton(rows = 5) {
    return <RegularTableSkeleton rows={rows} columns={9} />;
  }

  renderCreatePartner() {
    const { showSlideOut } = this.state;
    const { online } = this.props;
    return (
      <LocalSlideOut open={showSlideOut} extraClasses={["create-item"]}>
        <CreatePartner
          online={online}
          removeLogo={this.removeLogo}
          updateState={this.afterCreatePartner}
          closeSlideOut={() => {
            this.setState(
              produce((draft) => {
                draft.showSlideOut = false;
              })
            );
          }}
          partner={this.indexData?.partner?.[this.selectedPartnerId]}
        />
      </LocalSlideOut>
    );
  }

  render() {
    const { auth, online, getAdminPartners, checkedItems } = this.props;

    return (
      <>
        {this.renderCreatePartner()}
        <section className="dashboard-wrapper">
          <Header title="Settings — Partners" auth={auth} online={online} />
          <section className="dashboard-body">
            <section className="tab-content-wrapper is-opened">
              {/* Filters Wrapper Start */}
              <section className="table-options-wrapper">
                <div className="table-options-group level">
                  <div className="level-left filters-section has-text people">
                    <div className="level-item">
                      <p className="filter-text">Add &amp; manage partners</p>
                    </div>
                  </div>
                  <div className="level-right">
                    <div className="level-item">
                      <button type="button" className="button is-link" onClick={this.toggleCreatePartnerSlideOut}>
                        Add a Partner
                      </button>
                    </div>
                  </div>
                </div>
              </section>
              {/* Filters Wrapper End */}
              {/* Table Wrapper Start */}
              <div className="table-wrapper">
                <div className="table fixed-width x-scroll is-fullwidth is-hoverable">
                  <div className="table-body">
                    <WithSwrPages
                      auth={auth}
                      online={online}
                      baseUrl={baseUrl}
                      resource="partner"
                      onData={this.onData}
                      fetcher={getAdminPartners}
                      setCallbacks={this.setActionCallbacks}
                    >
                      {({ loadMore, isLoadingMore, isReachingEnd }) => {
                        this.setGroupCounts();
                        return (
                          <GroupedTable
                            loadMore={loadMore}
                            loading={isLoadingMore}
                            contentIds={this.partnerIds}
                            isReachingEnd={isReachingEnd}
                            skeleton={this.renderSkeleton}
                            groupCounts={this.groupCounts}
                            fixedItemHeight={tableRowHeight}
                            loaderRef={this.infiniteLoaderRef}
                            groupContent={this.renderPartnerHeader}
                            renderContentRow={this.renderPartnerRow}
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

AdminPartner.propTypes = {
  online: PropTypes.bool.isRequired,
  selectAll: PropTypes.bool.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  handleSelectAll: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  handleCheckBoxChange: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired
};

export default withCheckboxes(connect(null, { getAdminPartners })(AdminPartner));
