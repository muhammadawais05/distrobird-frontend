import PropTypes from "prop-types";

import Dropdown from "../../../components/dropdowns/dropdown";
import DropdownTrigger from "../../../components/dropdowns/trigger";

const TableDropdown = ({
  id,
  triggerCancel,
  triggerCapture,
  setTransactionId,
  canCreateTransaction,
  canRefundTransaction
}) => {
  return (
    <div className="dropdown">
      <Dropdown
        Trigger={({ onClick }) => (
          <DropdownTrigger
            onClick={() => {
              setTransactionId(id);
              onClick();
            }}
          />
        )}
        Child={() => (
          <div className="dropdown-content">
            <a className="dropdown-item">Send Message</a>
            <hr className="dropdown-divider" />
            {canCreateTransaction && (
              <a className="dropdown-item" onClick={() => triggerCapture(id)}>
                Complete charge
              </a>
            )}
            {canRefundTransaction && (
              <a className="dropdown-item" onClick={() => triggerCancel(id)}>
                Cancel
              </a>
            )}
          </div>
        )}
        contentWrapperClassName="table-options dropdown-menu is-opened"
      />
    </div>
  );
};

TableDropdown.propTypes = {
  id: PropTypes.string.isRequired,
  triggerCancel: PropTypes.func.isRequired,
  triggerCapture: PropTypes.func.isRequired,
  setTransactionId: PropTypes.func.isRequired,
  canCreateTransaction: PropTypes.bool.isRequired,
  canRefundTransaction: PropTypes.bool.isRequired
};

export default TableDropdown;
