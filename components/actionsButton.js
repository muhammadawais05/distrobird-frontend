import PropTypes from "prop-types";
import { useRef, useCallback } from "react";

import Dropdown from "./dropdowns/dropdown";

const ActionsButton = ({ cta, renderAdditionalActions }) => {
  const disableClickHandlerRef = useRef();

  const trigger = useCallback(
    ({ onClick, disableClickHandler }) => {
      // todo we might no longer need disableClickHandler in the entire app.. depends on the new UI import
      // todo plus we have fixed the remounting issue
      disableClickHandlerRef.current = disableClickHandler;
      return (
        <button
          type="button"
          onClick={onClick}
          aria-haspopup="true"
          aria-controls="dropdown-menu3"
          className="button is-link dropdown-trigger"
        >
          <span>{cta}</span>
          <span className="icon is-small">
            <i aria-hidden="true" className="fas fa-angle-down" />
          </span>
        </button>
      );
    },
    [cta]
  );

  const child = useCallback(
    () => <div className="dropdown-content">{renderAdditionalActions(disableClickHandlerRef.current)}</div>,
    [renderAdditionalActions]
  );

  return (
    <div className="level-item ">
      <div className="dropdown">
        <Dropdown
          Child={child}
          Trigger={trigger}
          contentWrapperClassName="dropdown-menu sm-filter-options right is-opened"
        />
      </div>
    </div>
  );
};

ActionsButton.defaultProps = {
  cta: "Actions"
};

ActionsButton.propTypes = {
  cta: PropTypes.string,
  renderAdditionalActions: PropTypes.func.isRequired
};

export default ActionsButton;
