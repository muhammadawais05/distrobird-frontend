import PropTypes from "prop-types";

import Header from "./header";
import Profile from "./profile";

const PeopleSlideout = ({
  auth,
  tabs,
  data,
  online,
  resource,
  channels,
  currentTab,
  clearbitData,
  resourceType,
  setCurrentTab,
  closeSlideout,
  updateResource
}) => {
  return (
    <>
      <Header
        channels={channels}
        resource={resource}
        clearbitData={clearbitData}
        resourceType={resourceType}
        closeSlideout={closeSlideout}
      />
      <Profile
        auth={auth}
        tabs={tabs}
        data={data}
        online={online}
        resource={resource}
        currentTab={currentTab}
        clearbitData={clearbitData}
        resourceType={resourceType}
        setCurrentTab={setCurrentTab}
        updateResource={updateResource}
      />
    </>
  );
};

PeopleSlideout.defaultProps = {
  data: {},
  channels: [],
  clearbitData: undefined,
  updateResource: undefined
};

PeopleSlideout.propTypes = {
  updateResource: PropTypes.func,
  online: PropTypes.bool.isRequired,
  data: PropTypes.instanceOf(Object),
  channels: PropTypes.instanceOf(Array),
  currentTab: PropTypes.string.isRequired,
  closeSlideout: PropTypes.func.isRequired,
  setCurrentTab: PropTypes.func.isRequired,
  resourceType: PropTypes.string.isRequired, // person or site_visitor
  clearbitData: PropTypes.instanceOf(Object),
  tabs: PropTypes.instanceOf(Array).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  resource: PropTypes.instanceOf(Object).isRequired
};

export default PeopleSlideout;
