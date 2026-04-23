import Dropdown from "../../components/dropdowns/dropdown";
import DropdownTrigger from "../../components/dropdowns/trigger";

const TableDropdown = () => {
  return (
    <div className="dropdown">
      <Dropdown
        Trigger={({ onClick }) => (
          <DropdownTrigger
            onClick={() => {
              onClick();
            }}
          />
        )}
        Child={() => (
          <div className="dropdown-content">
            <a className="dropdown-item">Send Message</a>
          </div>
        )}
        contentWrapperClassName="table-options dropdown-menu is-opened"
      />
    </div>
  );
};

TableDropdown.propTypes = {};

export default TableDropdown;
