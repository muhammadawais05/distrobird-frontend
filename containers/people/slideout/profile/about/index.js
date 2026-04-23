import PropTypes from "prop-types";

import Tags from "./tags";
import Groups from "./groups";
import Campaigns from "./campaigns";
import Attributes from "./attributes";
import EnrichedData from "./enrichedData";
import RecentContacts from "./recentContacts";
import PersonVisibility from "./personVisibility";

const About = ({
  auth,
  online,
  canEdit,
  resource,
  defaultEmail,
  defaultPhone,
  resourceType,
  clearbitData,
  otherChannels,
  enrichingEmail,
  canModifyGroup,
  mutateChannels,
  updateResource,
  enrichingPhone,
  everyoneApiData
}) => {
  return (
    <>
      <Attributes
        auth={auth}
        online={online}
        canEdit={canEdit}
        resource={resource}
        defaultPhone={defaultPhone}
        defaultEmail={defaultEmail}
        resourceType={resourceType}
        otherChannels={otherChannels}
        mutateChannels={mutateChannels}
        updateResource={updateResource}
      />
      <hr className="user-info-divider" />
      <PersonVisibility auth={auth} online={online} resource={resource} />
      <hr className="user-info-divider" />
      <RecentContacts auth={auth} online={online} resource={resource} resourceType={resourceType} />
      <hr className="user-info-divider" />
      <EnrichedData
        auth={auth}
        clearbitData={clearbitData}
        enrichingEmail={enrichingEmail}
        enrichingPhone={enrichingPhone}
        everyoneApiData={everyoneApiData}
      />
      <hr className="user-info-divider" />
      <Tags auth={auth} online={online} resource={resource} />
      <hr className="user-info-divider" />
      <Campaigns />
      <hr className="user-info-divider" />
      <Groups auth={auth} online={online} resource={resource} canModifyGroup={canModifyGroup} />
    </>
  );
};

About.defaultProps = {
  clearbitData: undefined,
  defaultEmail: undefined,
  defaultPhone: undefined,
  everyoneApiData: undefined
};

About.propTypes = {
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.bool.isRequired,
  canModifyGroup: PropTypes.bool.isRequired,
  enrichingEmail: PropTypes.bool.isRequired,
  enrichingPhone: PropTypes.bool.isRequired,
  updateResource: PropTypes.func.isRequired,
  resourceType: PropTypes.string.isRequired,
  mutateChannels: PropTypes.func.isRequired,
  defaultPhone: PropTypes.instanceOf(Object),
  defaultEmail: PropTypes.instanceOf(Object),
  clearbitData: PropTypes.instanceOf(Object),
  everyoneApiData: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  resource: PropTypes.instanceOf(Object).isRequired,
  otherChannels: PropTypes.instanceOf(Array).isRequired
};

export default About;
