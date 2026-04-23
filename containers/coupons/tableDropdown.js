import PropTypes from "prop-types";

import Dropdown from "../../components/dropdowns/dropdown";
import DropdownTrigger from "../../components/dropdowns/trigger";

const TableDropdown = ({ id, attributes, updateState, triggerDelete, setStripeCouponId }) => {
  return (
    <div className="dropdown">
      <Dropdown
        Trigger={({ onClick }) => (
          <DropdownTrigger
            onClick={() => {
              setStripeCouponId(id);
              onClick();
            }}
          />
        )}
        Child={() => (
          <div className="dropdown-content">
            <a
              className="dropdown-item"
              onClick={() => {
                updateState({ toggleCouponModal: true });
              }}
            >
              Edit
            </a>
            {attributes.redemptions_count === 0 && (
              <a className="dropdown-item" onClick={triggerDelete}>
                Delete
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
  updateState: PropTypes.func.isRequired,
  triggerDelete: PropTypes.func.isRequired,
  setStripeCouponId: PropTypes.func.isRequired,
  attributes: PropTypes.instanceOf(Object).isRequired
};

export default TableDropdown;
