import PropTypes from "prop-types";
import { useState, useEffect, useCallback } from "react";

import { slideoutTabs } from "../../../lib/resourceUtil/people";
import PeopleSlideout from "../../../containers/people/slideout";

const usePersonSlideout = ({
  open,
  auth,
  data,
  online,
  resource,
  channels,
  clearbitData,
  closeSlideout,
  updateResource,
  tabs = slideoutTabs,
  resourceType = "person",
  defaultTab = slideoutTabs[0]
}) => {
  const [slideoutData, setSlideoutData] = useState();
  const [currentSlideoutTab, setCurrentSlideoutTab] = useState(defaultTab);

  const getSlideoutData = useCallback(
    () => (
      <PeopleSlideout
        auth={auth}
        tabs={tabs}
        data={data}
        online={online}
        resource={resource}
        channels={channels}
        resourceType={resourceType}
        clearbitData={clearbitData}
        closeSlideout={closeSlideout}
        currentTab={currentSlideoutTab}
        updateResource={updateResource}
        setCurrentTab={setCurrentSlideoutTab}
      />
    ),
    [
      auth,
      tabs,
      data,
      online,
      resource,
      channels,
      resourceType,
      clearbitData,
      closeSlideout,
      updateResource,
      currentSlideoutTab
    ]
  );

  useEffect(() => {
    if (slideoutData && !open) setSlideoutData(undefined);
  }, [slideoutData, open]);

  useEffect(() => {
    if (open) setSlideoutData(getSlideoutData());
  }, [getSlideoutData, open, setSlideoutData]);

  return {
    slideoutData,
    setSlideoutData,
    getSlideoutData,
    currentSlideoutTab,
    setCurrentSlideoutTab
  };
};

usePersonSlideout.propTypes = {
  defaultTab: PropTypes.string,
  resourceType: PropTypes.string,
  open: PropTypes.bool.isRequired,
  tabs: PropTypes.instanceOf(Array),
  online: PropTypes.bool.isRequired,
  data: PropTypes.instanceOf(Object),
  closeSlideout: PropTypes.func.isRequired,
  updateResource: PropTypes.func.isRequired,
  clearbitData: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  resource: PropTypes.instanceOf(Object).isRequired,
  defaultChannels: PropTypes.instanceOf(Array).isRequired
};

export default usePersonSlideout;
