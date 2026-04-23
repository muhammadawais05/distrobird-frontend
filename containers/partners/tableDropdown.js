import PropTypes from "prop-types";

import Dropdown from "../../components/dropdowns/dropdown";
import DropdownTrigger from "../../components/dropdowns/trigger";

const TableDropdown = ({ id, triggerPartnerEdit, setPartnerId }) => {
  return (
    <div className="dropdown">
      <Dropdown
        Trigger={({ onClick }) => (
          <DropdownTrigger
            onClick={() => {
              setPartnerId(id);
              onClick();
            }}
          />
        )}
        Child={() => (
          <div className="dropdown-content">
            <a className="dropdown-item">Message</a>
            <a className="dropdown-item" onClick={triggerPartnerEdit}>
              Edit Partner
            </a>
          </div>
        )}
        contentWrapperClassName="table-options dropdown-menu is-opened"
      />
    </div>
  );
};

TableDropdown.propTypes = {
  id: PropTypes.string.isRequired,
  setPartnerId: PropTypes.func.isRequired,
  triggerPartnerEdit: PropTypes.func.isRequired
};

export default TableDropdown;
