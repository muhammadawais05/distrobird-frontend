import PropTypes from "prop-types";
import { useCallback } from "react";

import EmojiBox from "../../emojis/box";
import Dropdown from "../../dropdowns/dropdown";

const Component = ({ callback }) => {
  const trigger = useCallback(
    ({ onClick }) => (
      <div
        tabIndex={0}
        role="button"
        onClick={onClick}
        data-tip="Insert&nbsp;emoji"
        className="level-item options-icon-wrapper qtip tip-top"
      >
        <i className="fas fa-grin options-icon" />
      </div>
    ),
    []
  );

  const child = useCallback(
    ({ closeDropdown }) => (
      <div className="dropdown-content">
        <EmojiBox
          onSelect={(e) => {
            callback(e);
            closeDropdown();
          }}
        />
      </div>
    ),
    [callback]
  );

  return (
    <div className="dropdown is-up">
      <Dropdown Child={child} Trigger={trigger} contentWrapperClassName="dropdown-menu template-emoji-menu is-opened" />
    </div>
  );
};

Component.propTypes = {
  callback: PropTypes.func.isRequired
};

export default Component;
