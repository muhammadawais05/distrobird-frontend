import PropTypes from "prop-types";
import useSequencePermission from "../../../../../components/hooks/sequences/useSequencePermission";

const Dropdown = ({ auth, sequence, openSlideOut, closeDropdown, hasSequenceItem }) => {
  const step = hasSequenceItem ? 2 : 0;
  const { smsAllowed, callAllowed, emailAllowed, renderUpgradeTrigger } = useSequencePermission({ auth, sequence });

  return (
    <div className="dropdown-content">
      <a
        className="dropdown-item upgrade-dropdown"
        onClick={() => {
          if (callAllowed) openSlideOut("Call", step);
          closeDropdown();
        }}
      >
        Call step
        {!callAllowed && renderUpgradeTrigger("call")}
      </a>
      <a
        className="dropdown-item upgrade-dropdown"
        onClick={() => {
          if (emailAllowed) openSlideOut("Email", step);
          closeDropdown();
        }}
      >
        Email step
        {!emailAllowed && renderUpgradeTrigger("email")}
      </a>
      <a
        className="dropdown-item upgrade-dropdown"
        onClick={() => {
          if (smsAllowed) openSlideOut("SMS", step);
          closeDropdown(); // todo maybe make this a ref?
        }}
      >
        SMS step
        {!smsAllowed && renderUpgradeTrigger("sms")}
      </a>
    </div>
  );
};

Dropdown.defaultProps = {
  sequence: undefined
};

Dropdown.propTypes = {
  sequence: PropTypes.instanceOf(Object),
  openSlideOut: PropTypes.func.isRequired,
  closeDropdown: PropTypes.func.isRequired,
  hasSequenceItem: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Dropdown;
