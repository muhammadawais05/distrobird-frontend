import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRouter } from "next/router";
import { useRef, useMemo, useEffect, useCallback } from "react";

import License from "./license";
import LicensesHeader from "./header";
import getPath from "../../../../config/url";
import EmptyState from "../../../../components/empty";
import getLicenses from "../../../../actions/licenses/getLicenses";
import useWithSwrPages from "../../../../components/swr/withSwrPages";
import GroupedTable from "../../../../components/infiniteLoader/groupedTable";
import { stringifyUrlAndParams, tableRowHeight } from "../../../../lib/object";
import RegularTableSkeleton from "../../../../components/skeletons/table/regularTable";

const List = ({
  auth,
  online,
  fetchOn,
  getLicenses,
  removeLicense,
  licensesIndexData,
  setLicensesCallbacks,
  triggerUnassignLicense,
  toggleShowAssignLicenseModal
}) => {
  const router = useRouter();

  const infiniteLoaderRef = useRef();

  const licensesUrl = useMemo(() => {
    if (!auth.organization?.id || !router.isReady) return "";

    return stringifyUrlAndParams(
      getPath("licensesPath", {
        organization_id: auth.organization.id
      }).as,
      { subscription_tier_billable_platform_product_id: router.query.stbpp_id }
    );
  }, [auth.organization?.id, router]);

  const { data, isLoadingMore, isReachingEnd, loadMore } = useWithSwrPages({
    auth,
    online,
    fetchOn,
    resource: "license",
    fetcher: getLicenses,
    baseUrl: licensesUrl,
    setCallbacks: setLicensesCallbacks
  });

  useEffect(() => {
    licensesIndexData.current = data;
  }, [data, licensesIndexData]);

  const licensesIds = useMemo(() => {
    return Object.keys(data?.license || {}).reverse();
  }, [data?.license]);

  const licensesGroupCounts = useMemo(() => {
    return licensesIds.length ? [licensesIds.length] : [];
  }, [licensesIds.length]);

  const renderLicensesSkeleton = useCallback((rows = 5) => <RegularTableSkeleton rows={rows} columns={5} />, []);

  const renderLicensesEmptyState = useCallback(() => <EmptyState type="license" />, []);

  const renderLicensesHeader = useCallback(() => <LicensesHeader />, []);

  const renderLicenses = useCallback(
    (index) => {
      const license = licensesIndexData.current.license[licensesIds[index]];
      const member = licensesIndexData.current.member?.[license.attributes.member_id];

      return (
        <License
          index={index}
          member={member}
          license={license}
          removeLicense={removeLicense}
          unassignLicense={triggerUnassignLicense}
          toggleShowAssignLicenseModal={toggleShowAssignLicenseModal}
        />
      );
    },
    [licensesIds, licensesIndexData, removeLicense, toggleShowAssignLicenseModal, triggerUnassignLicense]
  );

  return (
    <div className="table-wrapper rm-gutter">
      <div
        // TODO: this is causing constant reload
        style={{ height: "55vh" }}
        className="table fixed-width is-fullwidth is-hoverable fit-content"
      >
        <div className="table-body">
          <GroupedTable
            loadMore={loadMore}
            loading={isLoadingMore}
            contentIds={licensesIds}
            loaderRef={infiniteLoaderRef}
            isReachingEnd={isReachingEnd}
            fixedItemHeight={tableRowHeight}
            skeleton={renderLicensesSkeleton}
            groupCounts={licensesGroupCounts}
            renderContentRow={renderLicenses}
            groupContent={renderLicensesHeader}
            noContentRenderer={renderLicensesEmptyState}
          />
        </div>
      </div>
    </div>
  );
};

List.propTypes = {
  online: PropTypes.bool.isRequired,
  fetchOn: PropTypes.func.isRequired,
  getLicenses: PropTypes.func.isRequired,
  removeLicense: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  setLicensesCallbacks: PropTypes.func.isRequired,
  triggerUnassignLicense: PropTypes.func.isRequired,
  toggleShowAssignLicenseModal: PropTypes.func.isRequired,
  licensesIndexData: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getLicenses })(List);
