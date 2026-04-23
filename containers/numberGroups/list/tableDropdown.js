import PropTypes from "prop-types";
import { useCallback } from "react";

import Dropdown from "../../../components/dropdowns/dropdown";
import DropdownTrigger from "../../../components/dropdowns/trigger";

const TableDropdown = ({
  id,
  canEdit,
  canDelete,
  toggleEditModal,
  handleDeleteClick,
  setSelectedNumberGroupId
}) => {
  const trigger = useCallback(
    ({ onClick }) => {
      return (
        <DropdownTrigger
          onClick={() => {
            onClick();
            setSelectedNumberGroupId(id);
          }}
        />
      );
    },
    [id, setSelectedNumberGroupId]
  );

  const child = useCallback(() => {
    return (
      <div className="dropdown-content">
        {canEdit && (
          <a className="dropdown-item" onClick={toggleEditModal}>
            Edit Group
          </a>
        )}
        {canDelete && (
          <a className="dropdown-item" onClick={handleDeleteClick}>
            Delete Group
          </a>
        )}
      </div>
    );
  }, [canDelete, canEdit, handleDeleteClick, toggleEditModal]);

  return (
    <div className="dropdown">
      <Dropdown
        Child={child}
        Trigger={trigger}
        contentWrapperClassName="table-options dropdown-menu is-opened"
      />
    </div>
  );
};

TableDropdown.propTypes = {
  id: PropTypes.string.isRequired,
  canEdit: PropTypes.bool.isRequired,
  canDelete: PropTypes.bool.isRequired,
  toggleEditModal: PropTypes.func.isRequired,
  handleDeleteClick: PropTypes.func.isRequired,
  setSelectedNumberGroupId: PropTypes.func.isRequired
};

export default TableDropdown;
