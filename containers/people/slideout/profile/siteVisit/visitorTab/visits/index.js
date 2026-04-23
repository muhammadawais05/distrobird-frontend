import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useCallback, useMemo } from "react";

import SiteVisit from "./visit";
import getPath from "../../../../../../../config/url";
import LoadMore from "../../../../../../../components/loadMore";
import getSiteVisits from "../../../../../../../actions/siteVisits/getSiteVisits";

const SiteVisits = ({ auth, online, params, getSiteVisits, setInfoDetailsData }) => {
  const organizationId = auth.organization?.id;

  const baseUrl = useMemo(() => {
    if (!organizationId) return undefined;

    return getPath("siteVisitsPath", {
      organization_id: organizationId
    }).as;
  }, [organizationId]);

  const emptyState = useCallback(
    () => (
      <div className="user-info-block">
        <div className="user-info-head">
          {" "}
          <b>No site visits data available</b>{" "}
        </div>
      </div>
    ),
    []
  );

  const renderSkeleton = useCallback(() => <div></div>, []);

  const renderLoadMore = useCallback(
    (_, loading) => (
      <div className="user-info-block is-marginless">
        <a className="user-info-head is-black is-marginless for-load-more">
          <b>{loading ? "Loading..." : "Load more"}</b>
        </a>
      </div>
    ),
    []
  );

  const renderRow = useCallback((id, data) => {
    return <SiteVisit id={id} key={id} data={data} siteVisitCount={Object.keys(data.site_visit).length} />;
  }, []);

  return (
    <LoadMore
      auth={auth}
      online={online}
      params={params}
      baseUrl={baseUrl}
      renderRow={renderRow}
      resourceName="site_visit"
      renderEmptyState={emptyState}
      callback={setInfoDetailsData}
      resourceLoader={getSiteVisits}
      renderSkeleton={renderSkeleton}
      renderLoadMore={renderLoadMore}
    />
  );
};

SiteVisits.propTypes = {
  online: PropTypes.bool.isRequired,
  getSiteVisits: PropTypes.func.isRequired,
  setInfoDetailsData: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  params: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getSiteVisits })(SiteVisits);
