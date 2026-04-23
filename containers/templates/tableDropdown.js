import PropTypes from "prop-types";

import Dropdown from "../../components/dropdowns/dropdown";
import DropdownTrigger from "../../components/dropdowns/trigger";

const TableDropdown = ({
  id,
  canEdit,
  canMove,
  canDelete,
  canCreate,
  triggerSendTest,
  templateFolderId,
  triggerEditTemplate,
  triggerMoveTemplate,
  triggerDeleteTemplate,
  triggerCreateTemplate
}) => {
  return (
    <div className="dropdown">
      <Dropdown
        Trigger={({ onClick }) => {
          return <DropdownTrigger onClick={onClick} />;
        }}
        Child={() => (
          <div className="dropdown-content">
            {canEdit && (
              <a className="dropdown-item" onClick={() => triggerEditTemplate(id)}>
                Edit Template
              </a>
            )}
            {canCreate && (
              <a className="dropdown-item" onClick={() => triggerCreateTemplate(id)}>
                Duplicate Template
              </a>
            )}
            {canDelete && (
              <a className="dropdown-item" onClick={() => triggerDeleteTemplate(id)}>
                Delete Template
              </a>
            )}
            {!!templateFolderId && canMove && (
              <a className="dropdown-item" onClick={() => triggerMoveTemplate(id)}>
                Remove Template
              </a>
            )}
            {(canEdit || canCreate || canDelete || (!!templateFolderId && canMove)) && (
              <hr className="dropdown-divider" />
            )}
            <a className="dropdown-item" onClick={() => triggerSendTest(id)}>
              Send Test
            </a>
          </div>
        )}
        contentWrapperClassName="table-options dropdown-menu is-opened"
      />
    </div>
  );
};

TableDropdown.defaultProps = {
  templateFolderId: undefined
};

TableDropdown.propTypes = {
  id: PropTypes.string.isRequired,
  templateFolderId: PropTypes.string,
  canMove: PropTypes.bool.isRequired,
  canEdit: PropTypes.bool.isRequired,
  canCreate: PropTypes.bool.isRequired,
  canDelete: PropTypes.bool.isRequired,
  triggerSendTest: PropTypes.func.isRequired,
  triggerEditTemplate: PropTypes.func.isRequired,
  triggerMoveTemplate: PropTypes.func.isRequired,
  triggerDeleteTemplate: PropTypes.func.isRequired,
  triggerCreateTemplate: PropTypes.func.isRequired
};

export default TableDropdown;
