import PropTypes from "prop-types";
import { connect } from "react-redux";

import updatePrompt from "../../actions/prompt/updatePrompt";
import destroyGroupPeople from "../../actions/groupPeople/destroyGroupPeople";

const GroupPeopleDeleteButton = (props) => {
  const { disabled, online } = props;

  const onDestroyGroupPeopleConfirm = () => {
    if (!online) return undefined;

    const { groupId, updatePrompt, removePeople, getCheckedIds, destroyGroupPeople } = props;

    const ids = getCheckedIds();

    return destroyGroupPeople({ people_ids: ids, group_id: groupId })
      .then((res) => {
        removePeople(res, ids);
        updatePrompt({ open: false });
      })
      .catch();
  };

  const handleDestroyGroupPeople = () => {
    const { updatePrompt } = props;
    updatePrompt({
      open: true,
      headerText: "Delete people",
      callback: onDestroyGroupPeopleConfirm,
      disableWith: online ? undefined : "Yes",
      message: "Are you sure you want to remove these people from group?"
    });
  };

  const onClick = () => {
    disabled ? undefined : handleDestroyGroupPeople();
  };

  return (
    <>
      <div className="level-item">
        <button type="button" disabled={disabled} onClick={onClick} className="button is-outlined is-rounded">
          Remove From Group
        </button>
      </div>
    </>
  );
};

GroupPeopleDeleteButton.propTypes = {
  online: PropTypes.bool.isRequired,
  disabled: PropTypes.bool.isRequired,
  groupId: PropTypes.string.isRequired,
  removePeople: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  destroyGroupPeople: PropTypes.func.isRequired
};

export default connect(null, {
  updatePrompt,
  destroyGroupPeople
})(GroupPeopleDeleteButton);
