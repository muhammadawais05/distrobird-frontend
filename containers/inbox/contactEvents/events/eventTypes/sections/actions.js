import PropTypes from "prop-types";
import { useCallback } from "react";

import Image from "../../../../../../components/image";
import menuImage from "../../../../../../public/images/menu.png";
import Dropdown from "../../../../../../components/dropdowns/dropdown";

const Actions = ({
  openTag,
  setOpenTag,
  openComment,
  contactEvent,
  setActionsOpen,
  setOpenComment,
  toggleCreateTemplateModal
}) => {
  const trigger = useCallback(
    ({ onClick }) => (
      <div
        onClick={() => {
          setActionsOpen(true);
          onClick();
        }}
        aria-haspopup="true"
        aria-controls="dropdown-menu2"
        className="sms-action dropdown-trigger"
      >
        <Image alt="options icon" className="sms-action-icon" src={menuImage} />
      </div>
    ),
    [setActionsOpen]
  );

  const child = useCallback(
    ({ closeDropdown }) => (
      <div className="dropdown-content">
        <a className="dropdown-item">Create a task</a>
        <a className="dropdown-item" onClick={toggleCreateTemplateModal}>
          Save macro
        </a>
        {(contactEvent.attributes.contact_event_tag_ids || []).length === 0 && (
          <a
            className="dropdown-item"
            onClick={() => {
              setOpenTag(!openTag);
              closeDropdown();
            }}
          >
            {openTag ? "Close" : "Add"} tag
          </a>
        )}
        {contactEvent.attributes.comments_count === 0 && (
          <a
            className="dropdown-item"
            onClick={() => {
              setOpenComment(!openComment);
              closeDropdown();
            }}
          >
            {openComment ? "Close" : "Add"} comment
          </a>
        )}
        {/* <a className="dropdown-item">Snooze</a> */}
        <a className="dropdown-item">Move message</a>
      </div>
    ),
    [
      openTag,
      setOpenTag,
      openComment,
      setOpenComment,
      toggleCreateTemplateModal,
      contactEvent.attributes.comments_count,
      contactEvent.attributes.contact_event_tag_ids
    ]
  );

  return (
    <div className="sms-actions-wrapper">
      <div className="dropdown">
        <Dropdown
          Child={child}
          Trigger={trigger}
          closeCallback={() => setActionsOpen(false)}
          contentWrapperClassName="task-card-options dropdown-menu is-opened"
        />
      </div>
    </div>
  );
};

Actions.propTypes = {
  openTag: PropTypes.bool.isRequired,
  setOpenTag: PropTypes.func.isRequired,
  openComment: PropTypes.bool.isRequired,
  setActionsOpen: PropTypes.func.isRequired,
  setOpenComment: PropTypes.func.isRequired,
  toggleCreateTemplateModal: PropTypes.func.isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired
};

export default Actions;
