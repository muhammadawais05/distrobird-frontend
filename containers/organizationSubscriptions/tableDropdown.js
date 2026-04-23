import PropTypes from "prop-types";

import Dropdown from "../../components/dropdowns/dropdown";
import DropdownTrigger from "../../components/dropdowns/trigger";

const TableDropdown = ({ id, canCancel, triggerCancel, setSubscriptionId }) => {
  return (
    <div className="dropdown">
      <Dropdown
        Trigger={({ onClick }) => (
          <DropdownTrigger
            onClick={() => {
              setSubscriptionId(id);
              onClick();
            }}
          />
        )}
        Child={() => (
          <div className="dropdown-content">
            {canCancel && (
              <>
                <a className="dropdown-item" onClick={() => triggerCancel(id)}>
                  Cancel Subscription
                </a>
                <hr className="dropdown-divider" />
              </>
            )}
            <a className="dropdown-item">Send Message</a>
            <a className="dropdown-item">View Customer</a>
          </div>
        )}
        contentWrapperClassName="table-options dropdown-menu is-opened"
      />
    </div>
  );
};

TableDropdown.propTypes = {
  id: PropTypes.string.isRequired,
  canCancel: PropTypes.bool.isRequired,
  triggerCancel: PropTypes.func.isRequired,
  setSubscriptionId: PropTypes.func.isRequired
};

export default TableDropdown;
