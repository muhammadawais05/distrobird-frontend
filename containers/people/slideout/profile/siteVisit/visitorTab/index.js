import PropTypes from "prop-types";
import { useState, useMemo, useRef, useCallback, useEffect } from "react";

import Info from "../info";
import SiteVisits from "./visits";
import FormSubmissions from "./formSubmissions";

const infoKeys = ["Total visits", "IP address", "Organization", "Platform", "Locale"];

const VisitorTab = ({ auth, data, online, resource, resourceType }) => {
  const attributes = useRef({});
  const infoValues = useRef([]);
  const [infoDetails, setInfoDetails] = useState();
  const [infoLoading, setInfoLoading] = useState(true);
  const [dataPresent, setDataPresent] = useState(true);

  const params = useMemo(() => {
    if (resourceType === "person" && data.site_visitor_id) {
      return { site_visitor_id: data.site_visitor_id };
    }
    if (resourceType === "site_visitor") {
      return { site_visitor_id: resource.id };
    }
    return { person_id: resource.id };
  }, [data.site_visitor_id, resource.id, resourceType]);

  useEffect(() => {
    if (infoDetails && infoDetails.site_visitor) {
      attributes.current = Object.values(infoDetails.site_visitor)[0].attributes;
      infoValues.current.push(attributes.current.site_visits_count);
    }

    if (infoDetails && infoDetails.site_visit) {
      attributes.current = Object.values(infoDetails.site_visit)[0].attributes;
      infoValues.current.push(`${attributes.current.ip_address} . ARIN . RIPE`);
      infoValues.current.push("Organization Name");
      infoValues.current.push(`${attributes.current.web_browser} . ${attributes.current.operating_system}`);
      infoValues.current.push(`${attributes.current.geolocation} / ${attributes.current.language}`);
    }
  }, [infoDetails]);

  const setInfoDetailsData = useCallback(
    (isLoadingMore, payload) => {
      if (!infoDetails && payload && payload.site_visit) setInfoDetails(payload);
      if (!isLoadingMore && !payload.site_visit) setDataPresent(false);
      if (infoLoading) setInfoLoading(isLoadingMore);
    },
    [infoDetails, infoLoading]
  );

  return (
    <div className="site-visitor tab-content-wrapper is-opened">
      <Info
        infoKeys={infoKeys}
        tabName="site visit"
        infoLoading={infoLoading}
        infoValues={infoValues.current}
        latitude={attributes.current.latitude}
        longitude={attributes.current.longitude}
      />

      {dataPresent && (
        <>
          <SiteVisits auth={auth} online={online} params={params} setInfoDetailsData={setInfoDetailsData} />
          <FormSubmissions auth={auth} online={online} params={params} />
        </>
      )}
    </div>
  );
};

VisitorTab.propTypes = {
  online: PropTypes.bool.isRequired,
  resourceType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  data: PropTypes.instanceOf(Object).isRequired,
  resource: PropTypes.instanceOf(Object).isRequired
};

export default VisitorTab;
