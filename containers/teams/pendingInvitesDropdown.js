import PropTypes from "prop-types";

import Dropdown from "../../components/dropdowns/dropdown";
import DropdownTrigger from "../../components/dropdowns/trigger";

const TableDropdown = ({ id, handleResendModal, handleDeleteModal, setSelectedInvitationId }) => {
  return (
    <div className="dropdown">
      <Dropdown
        Trigger={({ onClick }) => (
          <DropdownTrigger
            onClick={() => {
              setSelectedInvitationId(id);
              onClick();
            }}
          />
        )}
        Child={() => (
          <div className="dropdown-content">
            <a className="dropdown-item" onClick={handleResendModal}>
              Resend invite
            </a>
            <a className="dropdown-item" onClick={handleDeleteModal}>
              Cancel invite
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
  handleResendModal: PropTypes.func.isRequired,
  handleDeleteModal: PropTypes.func.isRequired,
  setSelectedInvitationId: PropTypes.func.isRequired
};

export default TableDropdown;
