import pluralize from "pluralize";
import PropTypes from "prop-types";

const OnboardingWorkspaceList = ({ id, key, data, isEnterKeyEvent, onChooseWorkspace }) => {
  const org = data.organization[id];

  return (
    <a
      key={key}
      title={org.attributes.name}
      className="onboarding-work-item"
      onClick={() => onChooseWorkspace(id)}
      onKeyUp={(e) => isEnterKeyEvent(e) && onChooseWorkspace(id)}
    >
      <span className="onboarding-work-avatar">{org.attributes.name.charAt(0)}</span>
      <h5 className="onboarding-work-item-title">{org.attributes.name}</h5>
      <span className="onboarding-work-desc">
        {" "}
        {pluralize(
          "member",
          data.organization_stat[org.attributes.organization_stat_id].attributes.members_count,
          true
        )}{" "}
      </span>
    </a>
  );
};

OnboardingWorkspaceList.propTypes = {
  id: PropTypes.string.isRequired,
  key: PropTypes.string.isRequired,
  isEnterKeyEvent: PropTypes.func.isRequired,
  onChooseWorkspace: PropTypes.func.isRequired,
  data: PropTypes.instanceOf(Object).isRequired
};

export default OnboardingWorkspaceList;
