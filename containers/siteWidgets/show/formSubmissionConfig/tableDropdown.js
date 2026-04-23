import PropTypes from "prop-types";

import Dropdown from "../../../../components/dropdowns/dropdown";
import DropdownTrigger from "../../../../components/dropdowns/trigger";

const TableDropdown = ({
  id,
  attributes,
  setSelectedConfigId,
  deleteFormSubmissionConfig,
  changeFormSubmissionConfigStatus,
  openFormSubmissionConfigSlideout
}) => {
  return (
    <div className="dropdown">
      <Dropdown
        Trigger={({ onClick }) => (
          <DropdownTrigger
            onClick={() => {
              setSelectedConfigId(id);
              onClick();
            }}
          />
        )}
        Child={() => (
          <div className="dropdown-content">
            <a
              className="dropdown-item"
              onClick={() => {
                openFormSubmissionConfigSlideout("edit");
              }}
            >
              Edit
            </a>

            <a className="dropdown-item" onClick={changeFormSubmissionConfigStatus}>
              {attributes.enabled ? "Disable" : "Enable"}
            </a>
            <a className="dropdown-item" onClick={deleteFormSubmissionConfig}>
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
  setSelectedConfigId: PropTypes.func.isRequired,
  attributes: PropTypes.instanceOf(Object).isRequired,
  deleteFormSubmissionConfig: PropTypes.func.isRequired,
  changeFormSubmissionConfigStatus: PropTypes.func.isRequired,
  openFormSubmissionConfigSlideout: PropTypes.func.isRequired
};

export default TableDropdown;
