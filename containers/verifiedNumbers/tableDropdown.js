import PropTypes from "prop-types";

import Dropdown from "../../components/dropdowns/dropdown";
import DropdownTrigger from "../../components/dropdowns/trigger";

const TableDropdown = ({ id, setVerifiedNumberId, showDeletePopup }) => {
  return (
    <div className="dropdown">
      <Dropdown
        Trigger={({ onClick }) => (
          <DropdownTrigger
            onClick={() => {
              setVerifiedNumberId(id);
              onClick();
            }}
          />
        )}
        Child={() => (
          <div className="dropdown-content">
            <a className="dropdown-item" onClick={showDeletePopup}>
              Delete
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
  showDeletePopup: PropTypes.func.isRequired,
  setVerifiedNumberId: PropTypes.func.isRequired
};

export default TableDropdown;
