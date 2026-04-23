import PropTypes from "prop-types";

import { formatTableDateTime } from "../../../lib/dateUtil";
import { getPersonDefaultInfo } from "../../../lib/resourceUtil/people";

const Header = ({ resource, channels, clearbitData, resourceType, closeSlideout }) => {
  const lastContactTime = resource.attributes.last_contacted_at;

  // site_visitor will always have a name but a person might not so default to email or phone number
  const getName = () => {
    if (resourceType !== "person") return resource.attributes.name;

    const info = getPersonDefaultInfo(resource, channels);
    return info.name || clearbitData?.attributes?.data?.name || info.email || info.phone_number;
  };

  return (
    <div className="profile-details-header">
      <div className="header-info">
        <p className="profile-username">{getName()}</p>
        {!!lastContactTime && (
          <p className="user-last-contacted">
            Last Contacted: {formatTableDateTime(lastContactTime, "h:mmA - MMM. D, YYYY")}
          </p>
        )}
      </div>
      <div className="header-actions">
        <div role="presentation" onClick={closeSlideout} className="close-button" />
      </div>
    </div>
  );
};

Header.defaultProps = {
  clearbitData: undefined
};

Header.propTypes = {
  closeSlideout: PropTypes.func.isRequired,
  resourceType: PropTypes.string.isRequired,
  clearbitData: PropTypes.instanceOf(Object),
  channels: PropTypes.instanceOf(Array).isRequired,
  resource: PropTypes.instanceOf(Object).isRequired
};

export default Header;
