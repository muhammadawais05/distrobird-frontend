import PropTypes from "prop-types";
import { useCallback } from "react";

import Image from "../../../../../../../../components/image";
import Dropdown from "../../../../../../../../components/dropdowns/dropdown";
import LinkSkeleton from "../../../../../../../../components/skeletons/inbox/line";
import optionsDarkImage from "../../../../../../../../public/images/options-dark.svg";

const Actions = ({ email, openTag, loading, setOpenTag, openComment, contactEvent, setOpenType, setOpenComment }) => {
  const trigger = useCallback(
    ({ onClick }) =>
      loading ? (
        <LinkSkeleton width={25} />
      ) : (
        <div
          onClick={onClick}
          aria-haspopup="true"
          aria-controls="dropdown-menu2"
          className="task-card-options dropdown-trigger"
        >
          <Image src={optionsDarkImage} alt="options icon" />
        </div>
      ),
    [loading]
  );

  const child = useCallback(
    ({ closeDropdown }) => (
      <div className="dropdown-content">
        {!!email.attributes.nylas_id && (
          <>
            <a
              className="dropdown-item"
              onClick={() => {
                setOpenType((state) => (state === "reply" ? undefined : "reply"));
                closeDropdown();
              }}
            >
              Reply
            </a>
            <a
              className="dropdown-item"
              onClick={() => {
                setOpenType((state) => (state === "forward" ? undefined : "forward"));
                closeDropdown();
              }}
            >
              Forward
            </a>
            <a
              className="dropdown-item"
              onClick={() => {
                setOpenType((state) => (state === "forward_new_conversation" ? undefined : "forward_new_conversation"));
                closeDropdown();
              }}
            >
              Forward as new conversation
            </a>
            {/* <a href="#" className="dropdown-item">
              Resend
            </a>
            <a href="#" className="dropdown-item">
              Resend as new conversation
            </a> */}
          </>
        )}
        {(contactEvent.attributes.contact_event_tag_ids || []).length === 0 && (
          <a
            className="dropdown-item"
            onClick={() => {
              setOpenTag((state) => !state);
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
        {/* <a href="#" className="dropdown-item">
          Snooze
        </a>
        <a href="#" className="dropdown-item">
          Move message
        </a>
        <a href="#" className="dropdown-item">
          Print
        </a> */}
      </div>
    ),
    [
      openTag,
      setOpenTag,
      setOpenType,
      openComment,
      setOpenComment,
      email.attributes.nylas_id,
      contactEvent.attributes.comments_count,
      contactEvent.attributes.contact_event_tag_ids
    ]
  );

  return (
    <div className="conversation-more">
      <div className="dropdown ">
        <Dropdown Child={child} Trigger={trigger} contentWrapperClassName="message-options dropdown-menu is-opened" />
      </div>
    </div>
  );
};

Actions.propTypes = {
  loading: PropTypes.bool.isRequired,
  openTag: PropTypes.bool.isRequired,
  setOpenTag: PropTypes.func.isRequired,
  setOpenType: PropTypes.func.isRequired,
  openComment: PropTypes.bool.isRequired,
  setOpenComment: PropTypes.func.isRequired,
  email: PropTypes.instanceOf(Object).isRequired,
  contactEvent: PropTypes.instanceOf(Object).isRequired
};

export default Actions;
