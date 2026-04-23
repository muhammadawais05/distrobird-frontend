import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useState, useRef, useCallback } from "react";

import getModel from "../../../../config/modelMap";
import Dropdown from "../../../../components/dropdowns/dropdown";
import MembersSearch from "../../../../containers/members/membersSearch";
import assignConversation from "../../../../actions/conversations/assignConversation";

// broke this out because typing in the input field rerender the dropdown
// which makes the input field lose focus
const Body = ({ auth, online, selectedConversation, closeDropdown }) => {
  const dispatch = useDispatch();

  const [member, setMember] = useState();
  const [busy, setBusy] = useState(false);
  const params = useRef({ type: "for_org_members" });

  if (selectedConversation.attributes.assignable_type === getModel("team")) {
    params.current.type = "for_in_team";
    params.current.team_id = selectedConversation.attributes.assignable_id;
  }

  const onAssignClick = () => {
    setBusy(true);
    dispatch(
      assignConversation({
        member_id: member.value,
        id: selectedConversation.id
      })
    )
      .then((res) => {
        // TODO update state for conversation and member for inbox. show alert. .. remove conversation if in assigned to me inbox
        closeDropdown();
      })
      .catch(() => setBusy(false));
  };

  return (
    <div className="dropdown-content">
      <div className="dropdown-item head">
        <div className="level">
          <div className="level-left">
            <div className="level-item">
              <span className="blue">
                <i className="fas fa-check fa-sm" />
                Assign conversation
              </span>
            </div>
          </div>
        </div>
      </div>
      <hr className="dropdown-divider" />
      <div className="dropdown-item input-group">
        <MembersSearch
          clearable
          searchable
          auth={auth}
          cacheOptions
          online={online}
          onChange={setMember}
          defaultValue={member}
          params={params.current}
        />
      </div>
      <div className="dropdown-menu-body" />
      <div className="dropdown-item tail">
        <div className="level">
          <div className="level-left">
            <div className="level-item">
              <button
                type="button"
                onClick={onAssignClick}
                disabled={!online || busy || !member}
                className="button is-small is-outlined"
              >
                Assign
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Body.propTypes = {
  online: PropTypes.bool.isRequired,
  closeDropdown: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  selectedConversation: PropTypes.instanceOf(Object).isRequired
};

const Assign = ({ auth, online, selectedConversation }) => {
  const trigger = useCallback(
    ({ onClick }) => (
      <button
        type="button"
        aria-haspopup="true"
        aria-controls="dropdown-menu3"
        onClick={selectedConversation ? onClick : undefined}
        className="button is-outlined dropdown-trigger"
      >
        <span>Assign</span>
        <span className="icon is-small">
          <i className="fas fa-angle-down" aria-hidden="true" />
        </span>
      </button>
    ),
    [selectedConversation]
  );

  const child = useCallback(
    ({ closeDropdown }) => (
      <Body auth={auth} online={online} closeDropdown={closeDropdown} selectedConversation={selectedConversation} />
    ),
    [auth, online, selectedConversation]
  );

  return (
    <div className="header-action dropdown">
      <Dropdown Child={child} Trigger={trigger} contentWrapperClassName="dropdown-menu assign-conversation is-opened" />
    </div>
  );
};

Assign.defaultProps = {
  selectedConversation: null
};

Assign.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  selectedConversation: PropTypes.instanceOf(Object)
};

export default Assign;
