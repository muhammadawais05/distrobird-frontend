import PropTypes from "prop-types";
import { useState, useCallback } from "react";
import OutsideClickHandler from "react-outside-click-handler";

import DropdownWrapper from "../../containers/common/animations/dropdownWrapper";
import AnimationWrapper from "../../containers/common/animations/animationWrapper";

// This dropdown contains the trigger and child (content) and manages its own state.
// Ideal for dropdowns that are not repeated in the page.

const Dropdown = ({
  Child,
  Trigger,
  closeCallback,
  disableToggle, // TODO: need to merge this with disableClickhandler
  contentWrapperClassName
}) => {
  const [open, setOpen] = useState(false);

  const [disabled, setDisabled] = useState(false);

  const closeDropdown = useCallback(() => {
    closeCallback?.(); // todo do we need this?
    setOpen(false);
  }, [closeCallback]);

  const toggleDropdown = useCallback(() => {
    if (disableToggle) return;

    if (open) {
      closeDropdown();
    } else {
      setOpen(true);
    }
  }, [closeDropdown, open, disableToggle]);

  return (
    <OutsideClickHandler disabled={disabled} onOutsideClick={closeDropdown}>
      {Trigger({
        open,
        onClick: toggleDropdown,
        // todo we might no longer need disableClickHandler in the entire app.. depends on the new UI import
        // todo plus we have fixed the remounting issue
        disableClickHandler: setDisabled
      })}
      <AnimationWrapper>
        {open && (
          <DropdownWrapper wrapperClassName={contentWrapperClassName}>{Child({ closeDropdown })}</DropdownWrapper>
        )}
      </AnimationWrapper>
    </OutsideClickHandler>
  );
};

Dropdown.defaultProps = {
  disableToggle: false,
  closeCallback: undefined,
  contentWrapperClassName: ""
};

Dropdown.propTypes = {
  disableToggle: PropTypes.bool,
  closeCallback: PropTypes.func,
  Child: PropTypes.func.isRequired,
  Trigger: PropTypes.func.isRequired,
  contentWrapperClassName: PropTypes.string
};

export default Dropdown;
