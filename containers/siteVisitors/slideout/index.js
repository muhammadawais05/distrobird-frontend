import PropTypes from "prop-types";
import { useMemo, useCallback } from "react";

import { slideoutTabs } from "../../../lib/resourceUtil/people";
import usePersonSlideout from "../../../components/hooks/people/usePersonSlideout";

const siteVisitorTab = ["Site Visit"];

const SlideOut = ({ auth, data, online, onUpdate, getChannels, closeSlideout, siteVisitorId }) => {
  const siteVisitorObj = data?.site_visitor[siteVisitorId];
  const { person_id: personId } = siteVisitorObj.attributes;

  const tabs = useMemo(() => (personId ? slideoutTabs : siteVisitorTab), [personId]);
  const resourceType = useMemo(() => (personId ? "person" : "site_visitor"), [personId]);
  const resource = useMemo(
    () => (personId ? data.person[personId] : siteVisitorObj),
    [data.person, personId, siteVisitorObj]
  );
  const personChannels = useMemo(() => personId && getChannels(resource), [getChannels, personId, resource]);
  const clearbitData = useMemo(
    () => personId && data.clearbit_data && data.clearbit_data[resource.attributes.clearbit_data_id],
    [data.clearbit_data, personId, resource.attributes.clearbit_data_id]
  );

  const slideOutData = useMemo(
    () =>
      personId
        ? {
            ...data,
            site_visitor_id: siteVisitorId
          }
        : data,
    [data, personId, siteVisitorId]
  );

  // TODO: Finish up method
  const updateResource = useCallback(() => onUpdate(), [onUpdate]);

  const { slideoutData: personSlideoutData } = usePersonSlideout({
    auth,
    tabs,
    online,
    resource,
    open: true,
    clearbitData,
    resourceType,
    closeSlideout,
    updateResource,
    data: slideOutData,
    defaultTab: "Site Visit",
    channels: personChannels
  });

  return personSlideoutData;
};

SlideOut.defaultProps = {
  data: undefined,
  onUpdate: undefined,
  siteVisitorId: undefined
};

SlideOut.propTypes = {
  onUpdate: PropTypes.func,
  siteVisitorId: PropTypes.number,
  online: PropTypes.bool.isRequired,
  data: PropTypes.instanceOf(Object),
  getChannels: PropTypes.func.isRequired,
  closeSlideout: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default SlideOut;
