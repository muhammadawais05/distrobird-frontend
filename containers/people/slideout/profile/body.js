import PropTypes from "prop-types";

import About from "./about";
import SiteVisitBody from "./siteVisit";
import Attachments from "../../../inbox/slideout/attachments";

const slideoutBody = (
  data,
  auth,
  online,
  canEdit,
  resource,
  defaultEmail,
  defaultPhone,
  clearbitData,
  resourceType,
  otherChannels,
  mutateChannels,
  enrichingPhone,
  enrichingEmail,
  updateResource,
  canModifyGroup,
  everyoneApiData
) => ({
  About: (
    <About
      auth={auth}
      online={online}
      canEdit={canEdit}
      resource={resource}
      resourceType={resourceType}
      clearbitData={clearbitData}
      defaultEmail={defaultEmail}
      defaultPhone={defaultPhone}
      otherChannels={otherChannels}
      enrichingEmail={enrichingEmail}
      enrichingPhone={enrichingPhone}
      mutateChannels={mutateChannels}
      updateResource={updateResource}
      canModifyGroup={canModifyGroup}
      everyoneApiData={everyoneApiData}
    />
  ),
  Attachments: <Attachments auth={auth} online={online} conversationId={data.conversation_id} />,
  "Site Visit": (
    <SiteVisitBody auth={auth} data={data} online={online} resource={resource} resourceType={resourceType} />
  )
});

const Body = ({
  auth,
  data,
  online,
  canEdit,
  resource,
  currentTab,
  defaultEmail,
  clearbitData,
  resourceType,
  defaultPhone,
  otherChannels,
  enrichingEmail,
  enrichingPhone,
  mutateChannels,
  updateResource,
  canModifyGroup,
  everyoneApiData
}) =>
  slideoutBody(
    data,
    auth,
    online,
    canEdit,
    resource,
    defaultEmail,
    defaultPhone,
    clearbitData,
    resourceType,
    otherChannels,
    mutateChannels,
    enrichingPhone,
    enrichingEmail,
    updateResource,
    canModifyGroup,
    everyoneApiData
  )[currentTab];

Body.defaultProps = {
  clearbitData: undefined,
  defaultPhone: undefined,
  defaultEmail: undefined,
  updateResource: undefined,
  mutateChannels: undefined,
  enrichingEmail: undefined,
  everyoneApiData: undefined
};

Body.propTypes = {
  mutateChannels: PropTypes.func,
  updateResource: PropTypes.func,
  enrichingEmail: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.bool.isRequired,
  currentTab: PropTypes.string.isRequired,
  canModifyGroup: PropTypes.bool.isRequired,
  enrichingPhone: PropTypes.bool.isRequired,
  resourceType: PropTypes.string.isRequired,
  defaultPhone: PropTypes.instanceOf(Object),
  defaultEmail: PropTypes.instanceOf(Object),
  clearbitData: PropTypes.instanceOf(Object),
  everyoneApiData: PropTypes.instanceOf(Object),
  data: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  resource: PropTypes.instanceOf(Object).isRequired,
  otherChannels: PropTypes.instanceOf(Array).isRequired
};

export default Body;
