import pluralize from "pluralize";
import PropTypes from "prop-types";

import Image from "../image";
import chevronRightImage from "../../public/images/chevron-right.svg";

const SidebarWorkspaceList = ({ id, key, data, onChooseWorkspace }) => {
  const org = data.organization[id];
  return (
    <a
      key={key}
      onClick={() => {
        onChooseWorkspace(id);
      }}
      className="work-space-search-result-item"
    >
      <div className="workspace-inner-search-item">
        <div className="workspace-avatar">{org.attributes.name.charAt(0)}</div>
        <h6>{org.attributes.name}</h6>
      </div>
      <div className="workspace-inner-search-item">
        <span>
          {pluralize(
            "member",
            data.organization_stat[org.attributes.organization_stat_id].attributes.members_count,
            true
          )}
        </span>
        <Image src={chevronRightImage} alt="" />
      </div>
    </a>
  );
};

SidebarWorkspaceList.propTypes = {
  id: PropTypes.string.isRequired,
  key: PropTypes.string.isRequired,
  onChooseWorkspace: PropTypes.func.isRequired,
  data: PropTypes.instanceOf(Object).isRequired
};

export default SidebarWorkspaceList;
