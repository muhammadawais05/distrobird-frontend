import PropTypes from "prop-types";
import { useCallback } from "react";
import { useDispatch } from "react-redux";

import Image from "../../../../components/image";
import Dropdown from "../../../../components/dropdowns/dropdown";
import optionsBlackImage from "../../../../public/images/options-black.svg";
import { replaceContactEvents } from "../../../../reducers/inbox/contactEventsReducer";

const MoreOptions = ({ /* showStats, */ selectedConversation }) => {
  const dispatch = useDispatch();

  const onOpenSlideout = useCallback(
    (tabName) => dispatch(replaceContactEvents({ tabName, openSlideout: true })),
    [dispatch]
  );

  // const onToggleStats = () => replaceContactEvents({ showStats: !showStats });

  const trigger = useCallback(
    ({ onClick }) => (
      <button
        type="button"
        aria-haspopup="true"
        aria-controls="dropdown-menu3"
        onClick={selectedConversation ? onClick : undefined}
        className="button is-outlined dropdown-trigger more-actions"
      >
        <Image alt="avatar" className="options-icon" src={optionsBlackImage} />
      </button>
    ),
    [selectedConversation]
  );

  const child = useCallback(
    ({ closeDropdown }) => (
      <div className="dropdown-content">
        <a
          className="dropdown-item"
          onClick={() => {
            onOpenSlideout("Attachments");
            closeDropdown();
          }}
        >
          View all attachments
        </a>
        <a
          className="dropdown-item"
          onClick={() => {
            onOpenSlideout("About");
            closeDropdown();
          }}
        >
          View profile
        </a>
        {/* <a className="dropdown-item">Unsubscribe</a>

        <a
          onClick={() => {
            onToggleStats();
            closeDropdown();
          }}
          className="dropdown-item"
        >
          {showStats ? "Close" : "Show"} stats
        </a> */}
      </div>
    ),
    [onOpenSlideout]
  );

  return (
    <div className="header-action dropdown">
      <Dropdown
        Child={child}
        Trigger={trigger}
        contentWrapperClassName="dropdown-menu sm-filter-options right is-opened"
      />
    </div>
  );
};

MoreOptions.defaultProps = {
  selectedConversation: null
};

MoreOptions.propTypes = {
  // showStats: PropTypes.bool.isRequired,
  selectedConversation: PropTypes.instanceOf(Object)
};

export default MoreOptions;
