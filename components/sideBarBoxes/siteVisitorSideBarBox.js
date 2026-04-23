import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import getPath from "../../config/url";
import { useWithSWR } from "../swr/withSWR";
import RegularSideBarBox from "./regularSidebarBox";
import { NO_FOCUS_REVALIDATION } from "../../config/swr";
import getResourceCount from "../../actions/reports/getResourceCount";
import { useSiteVisitStateContext, useSiteVisitDispatchContext } from "../contexts/siteVisitor";

const REFRESH_INTERVAL = 20000;

const SiteVisitorSideBarBox = ({ auth, online, getResourceCount }) => {
  const mutate = useRef();
  const timeout = useRef();

  const [onlineCount, setOnlineCount] = useState(0);
  const [siteVisitorsCount, setSiteVisitorsCount] = useState(0);
  const [formSubmissionsCount, setFormSubmissionsCount] = useState(0);

  const organizationId = auth.organization?.id;

  const siteVisitDispatchContext = useSiteVisitDispatchContext();
  const { isFeedPaused, refreshCounter } = useSiteVisitStateContext();

  const baseUrl = useMemo(() => {
    if (!organizationId) return undefined;

    return getPath("siteVisitorsStatsCountPath", {
      organization_id: organizationId
    }).route;
  }, [organizationId]);

  const resetTimeout = useCallback(() => {
    window.clearTimeout(timeout.current);
    timeout.current = null;
  }, []);

  useEffect(() => {
    if (isFeedPaused) resetTimeout();
  }, [isFeedPaused, resetTimeout]);

  const setCallbacks = useCallback(({ mutateData }) => {
    mutate.current = mutateData;
  }, []);

  const { data, isValidating } = useWithSWR({
    auth,
    online,
    baseUrl,
    setCallbacks,
    fetcher: getResourceCount,
    config: NO_FOCUS_REVALIDATION
  });

  const organizationStat = data && data.organization_stat;

  useEffect(() => {
    if (refreshCounter && !isValidating) {
      resetTimeout();
      mutate.current({});
    }
  }, [isValidating, refreshCounter, resetTimeout]);

  useEffect(() => {
    if (isFeedPaused || isValidating || timeout.current || !mutate.current) {
      // do nothing. Don't return since we need to register the effect cleanup
    } else {
      timeout.current = window.setTimeout(() => siteVisitDispatchContext({ type: "REFRESH_LIVE" }), REFRESH_INTERVAL);
    }
    return resetTimeout;
  }, [isValidating, isFeedPaused, resetTimeout, refreshCounter, siteVisitDispatchContext]);

  // TODO: We're not handling a case where counter request are not returned in order
  // We might want to send timestamps from the backend and have a comparison on the frontend

  useEffect(() => {
    if (organizationStat && !isFeedPaused) {
      const { attributes } = Object.values(organizationStat)[0];
      setOnlineCount(attributes.online_site_visitors_count || 0);
      setSiteVisitorsCount(attributes.site_visitors_count || 0);
      setFormSubmissionsCount(attributes.form_submissions_count || 0);
    }
  }, [isFeedPaused, organizationStat]);

  const siteVisitorsBox = useMemo(() => {
    const params = auth.organization?.attributes?.slug
      ? { organization_id: auth.organization.attributes.slug }
      : undefined;

    return [
      {
        name: "Live",
        count: onlineCount,
        ...getPath("siteVisitorLivePath", params)
      },
      {
        name: "History",
        count: siteVisitorsCount,
        ...getPath("siteVisitorHistoryPath", params)
      },
      {
        name: "Form Submissions",
        count: formSubmissionsCount,
        ...getPath("siteVisitorFormSubmissionsPath", params)
      }
    ];
  }, [onlineCount, siteVisitorsCount, formSubmissionsCount, auth.organization?.attributes?.slug]);

  return <RegularSideBarBox auth={auth} title="Site Visitors" resourceItems={siteVisitorsBox} />;
};

SiteVisitorSideBarBox.propTypes = {
  online: PropTypes.bool.isRequired,
  getResourceCount: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getResourceCount })(SiteVisitorSideBarBox);
