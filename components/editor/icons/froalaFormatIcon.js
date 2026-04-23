import PropTypes from "prop-types";

import { isEnterKeyEvent } from "../../../lib/object";

const FroalaFormatIcon = ({ toggleFroalaToolbar }) => {
  const onEnter = (e) => isEnterKeyEvent(e) && toggleFroalaToolbar();

  return (
    <div className="level-item">
      <div className="dropdown is-up">
        <div
          tabIndex={0}
          role="button"
          onKeyUp={onEnter}
          onClick={toggleFroalaToolbar}
          data-tip="Formatting&nbsp;options"
          className="level-item options-icon-wrapper qtip tip-top"
        >
          <i className="fas fa-font options-icon" />
        </div>
      </div>
    </div>
  );
};

FroalaFormatIcon.propTypes = {
  toggleFroalaToolbar: PropTypes.func.isRequired
};

export default FroalaFormatIcon;
