import PropTypes from "prop-types";

import Dropdown from "../../../components/dropdowns/dropdown";
import DropdownTrigger from "../../../components/dropdowns/trigger";

const TableDropdown = ({ id, canRefund, triggerRefund, setTransactionId }) => {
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
            {canRefund && (
              <a className="dropdown-item" onClick={() => triggerRefund(id)}>
                Refund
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
  triggerRefund: PropTypes.func.isRequired,
  setTransactionId: PropTypes.func.isRequired
};

export default TableDropdown;
