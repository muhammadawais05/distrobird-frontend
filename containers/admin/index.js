import pluralize from "pluralize";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useMemo, useState, useCallback } from "react";

import AdminReport from "./reports";
import getPath from "../../config/url";
// import DashboardFilter from "./filter";
import DashboardHeader from "./header";
import getModel from "../../config/modelMap";
import EmptyState from "../../components/empty";
import OverrideSlideOut from "./overrideSlideOut";
import { capitalize, tableRowHeight } from "../../lib/object";
import useWithSwrPages from "../../components/swr/withSwrPages";
import LocalSlideOut from "../../components/slideOut/localSlideOut";
import GroupedTable from "../../components/infiniteLoader/groupedTable";
import getOrganizations from "../../actions/organizations/getOrganizations";
import RegularTableSkeleton from "../../components/skeletons/table/regularTable";

// const PAGE_KEY = "admin_dashboard";
const EXTRA_CLASSES = ["profile-details", "for-org-details"];

const AdminDashboard = ({ auth, online, getOrganizations }) => {
  const [params, setParams] = useState({});
  const [organizationId, setOrganizationId] = useState();
  const [showSlideOut, setShowSlideOut] = useState(false);

  const baseUrl = useMemo(() => {
    if (auth.user?.attributes?.role === "admin") {
      return getPath("organizationsPath").as;
    }
    return "";
  }, [auth.user?.attributes?.role]);

  const { data, onAdd, loadMore, isLoadingMore, isReachingEnd, clearSwrPages } = useWithSwrPages({
    auth,
    online,
    params,
    baseUrl,
    resource: "organization",
    fetcher: getOrganizations
  });

  const organizationIds = useMemo(() => {
    return Object.keys(data?.organization || {}).reverse();
  }, [data?.organization]);

  const groupCounts = useMemo(() => {
    return organizationIds.length ? [organizationIds.length] : [];
  }, [organizationIds.length]);

  const updateState = useCallback(
    (obj) => {
      if (obj.params && obj.validFilters) {
        clearSwrPages(baseUrl, obj.params);
        setParams(obj.params);
      }

      if (obj.showSlideOut !== undefined) {
        setShowSlideOut(obj.showSlideOut);
      }

      if (obj.organizationId !== undefined) {
        setOrganizationId(obj.organizationId);
      }
    },
    [baseUrl, clearSwrPages]
  );

  const closeSlideOut = useCallback(() => {
    updateState({ showSlideOut: false, organizationId: null });
  }, [updateState]);

  const openSlideOut = useCallback(
    (id) => {
      updateState({ showSlideOut: true, organizationId: id });
    },
    [updateState]
  );

  const renderSlideOut = useCallback(() => {
    if (!organizationId) return "";

    const organization = data.organization[organizationId];
    return (
      <LocalSlideOut open={showSlideOut} extraClasses={EXTRA_CLASSES}>
        <OverrideSlideOut
          auth={auth}
          onAdd={onAdd}
          online={online}
          organization={organization}
          closeSlideOut={closeSlideOut}
        />
      </LocalSlideOut>
    );
  }, [auth, closeSlideOut, data?.organization, onAdd, online, organizationId, showSlideOut]);

  const renderEmptyState = useCallback(() => <EmptyState />, []);

  const getPlans = useCallback(
    (orgId) => {
      const plans = {};
      const {
        attributes: { active_platform_subscription_ids: activePlatformSubscriptionIds }
      } = data.organization[orgId];
      activePlatformSubscriptionIds.forEach((platformSubscriptionId) => {
        const {
          attributes: { licenses_count: licensesCount, subscription_tier_billable_platform_product_id: stbppId }
        } = data.platform_subscription[platformSubscriptionId];
        const {
          attributes: { billable_id: billableId, billable_type: billableType }
        } = data.subscription_tier_billable_platform_product[stbppId];
        if (billableType === getModel("platformFeatureGroup")) {
          const {
            attributes: { key }
          } = data.platform_feature_group[billableId];
          plans[key] = plans[key] || { licensesCount: 0 };
          plans[key].licensesCount += licensesCount;
        }
      });
      return plans;
    },
    [
      data?.organization,
      data?.platform_subscription,
      data?.platform_feature_group,
      data?.subscription_tier_billable_platform_product
    ]
  );

  const renderTableHeader = useCallback(() => {
    return (
      <div className="table-header">
        <div className="table-row">
          <div className="table-cell">S/N</div>
          <div className="table-cell">Org name</div>
          <div className="table-cell">Trialing</div>
          <div className="table-cell">MCV</div>
          <div className="table-cell">ACV</div>
          <div className="table-cell">Acct balance</div>
          <div className="table-cell">Members</div>
          <div className="table-cell">Campaigns and sequences</div>
          <div className="table-cell">Voice</div>
          <div className="table-cell">Numbers</div>
          <div className="table-cell">Billing type</div>
          <div className="table-cell">Admin name</div>
          <div className="table-cell">Admin role</div>
          <div className="table-cell">Admin email</div>
          <div className="table-cell">Admin number</div>
          <div className="table-cell">Inbound sms</div>
          <div className="table-cell">Outbound sms</div>
          <div className="table-cell">Call barging</div>
          <div className="table-cell">Conference</div>
          <div className="table-cell">Call recording/minute</div>
          <div className="table-cell">Call/voicemail transcription</div>
          <div className="table-cell">Number enrichment</div>
          <div className="table-cell">Email enrichment</div>
          <div className="table-cell">Billing start date</div>
          <div className="table-cell">Next invoice due date</div>
        </div>
      </div>
    );
  }, []);

  const getAcv = useCallback((mcv, acv) => {
    let sum = mcv * 12 + acv;
    if (sum) sum /= 100.0;
    return sum;
  }, []);

  const getMcv = useCallback((mcv, acv) => {
    let sum = (acv ? acv / 12.0 : 0) + mcv;
    if (sum) sum /= 100.0;
    return sum;
  }, []);

  const renderTableRow = useCallback(
    (index) => {
      const organization = data.organization[organizationIds[index]];
      const { attributes } = organization;
      const member = data.member?.[attributes.oldest_admin_id];
      const plans = getPlans(organization.id);
      const {
        attributes: { numbers_count: numbersCount, members_count: membersCount }
      } = data.organization_stat[attributes.organization_stat_id];
      return (
        <div className="table-row" key={organization.id}>
          <div className="table-cell">{index + 1}</div>
          <div className="table-cell" onClick={() => openSlideOut(organization.id)}>
            <a href="#" className="is-underlined">
              <b>{attributes.name}</b>
            </a>
          </div>
          <div className="table-cell">{attributes.within_trial_period ? "Yes" : "No"}</div>
          <div className="table-cell">{`$${getMcv(attributes.mcv, attributes.acv)}`}</div>
          <div className="table-cell">{`$${getAcv(attributes.mcv, attributes.acv)}`}</div>
          <div className="table-cell">{attributes.acct_balance ? `$${attributes.acct_balance / 100000}` : "$0"}</div>
          <div className="table-cell">{`${pluralize("member", membersCount, true)}`}</div>
          <div className="table-cell">
            {plans.campaigns_and_sequences
              ? `${pluralize("licence", plans.campaigns_and_sequences.licensesCount, true)}`
              : "--"}
          </div>
          <div className="table-cell">
            {plans.voice ? `${pluralize("license", plans.voice.licensesCount, true)}` : "--"}
          </div>
          <div className="table-cell">{`${pluralize("number", numbersCount, true)}`}</div>
          <div className="table-cell">{capitalize(attributes.billing_mode.split("_").join(""))}</div>
          <div className="table-cell">{member?.attributes?.name || "--"}</div>
          <div className="table-cell">{member?.attributes?.title || "--"}</div>
          <div className="table-cell">{member?.attributes?.email || "--"}</div>
          <div className="table-cell">{member?.attributes?.phone_number || "--"}</div>
          <div className="table-cell">--</div>
          <div className="table-cell">--</div>
          <div className="table-cell">--</div>
          <div className="table-cell">--</div>
          <div className="table-cell">--</div>
          <div className="table-cell">--</div>
          <div className="table-cell">--</div>
          <div className="table-cell">--</div>
          <div className="table-cell">--</div>
          <div className="table-cell">--</div>
        </div>
      );
    },
    [data?.member, data?.organization, data?.organization_stat, getAcv, getMcv, getPlans, openSlideOut, organizationIds]
  );

  const renderSkeleton = useCallback((rows = 5) => {
    return <RegularTableSkeleton rows={rows} columns={10} />;
  }, []);

  return (
    <>
      {renderSlideOut()}
      <section className="dashboard-wrapper">
        <DashboardHeader auth={auth} online={online} />
        <section className="dashboard-body">
          <section className="reports tab-content-wrapper is-opened">
            {/* <DashboardFilter auth={auth} online={online} onChange={updateState} pageKey={PAGE_KEY} /> */}
            <AdminReport auth={auth} online={online} />
            <div className="table-wrapper">
              <div className="table fixed-width is-fullwidth is-hoverable">
                <div className="table-body">
                  <GroupedTable
                    loadMore={loadMore}
                    loading={isLoadingMore}
                    groupCounts={groupCounts}
                    skeleton={renderSkeleton}
                    contentIds={organizationIds}
                    isReachingEnd={isReachingEnd}
                    fixedItemHeight={tableRowHeight}
                    groupContent={renderTableHeader}
                    renderContentRow={renderTableRow}
                    noContentRenderer={renderEmptyState}
                  />
                </div>
              </div>
            </div>
          </section>
        </section>
      </section>
    </>
  );
};

AdminDashboard.propTypes = {
  online: PropTypes.bool.isRequired,
  getOrganizations: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getOrganizations })(AdminDashboard);
