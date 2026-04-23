import PropTypes from "prop-types";

import Dropdown from "../../../../../components/dropdowns/dropdown";
import DropdownTrigger from "../../../../../components/dropdowns/trigger";

const TableDropdown = ({ id, setRuleId }) => {
  return (
    <div className="dropdown">
      <Dropdown
        Trigger={({ onClick }) => (
          <DropdownTrigger
            onClick={() => {
              setRuleId(id);
              onClick();
            }}
          />
        )}
        Child={() => (
          <div className="dropdown-content">
            <a className="dropdown-item">Edit</a>
            <hr className="dropdown-divider" />
            <a className="dropdown-item">Clone</a>
            <hr className="dropdown-divider" />
            <a className="dropdown-item">Delete</a>
          </div>
        )}
        contentWrapperClassName="table-options dropdown-menu is-opened"
      />
    </div>
  );
};

TableDropdown.propTypes = {
  id: PropTypes.string.isRequired,
  setRuleId: PropTypes.func.isRequired
};

export default TableDropdown;
