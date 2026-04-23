import PropTypes from "prop-types";

import { formatTableDate } from "../../../../lib/dateUtil";
import Dropdown from "../../../../components/dropdowns/dropdown";

const License = ({ index, member, license, removeLicense, unassignLicense, toggleShowAssignLicenseModal }) => {
  return (
    <div className="table-row">
      <div className="table-cell">{index + 1}</div>
      <div className="table-cell has-btn is-long">
        <span>{member?.attributes?.name || "Unassigned"}</span>
        <div className="dropdown is-active is-right">
          <Dropdown
            contentWrapperClassName="dropdown-menu is-opened"
            Child={() => (
              <div className="dropdown-content">
                {member ? (
                  <a className="dropdown-item" onClick={() => unassignLicense(license)}>
                    Unassign license
                  </a>
                ) : (
                  <a className="dropdown-item" onClick={() => toggleShowAssignLicenseModal(license)}>
                    Assign license
                  </a>
                )}
                <a className="dropdown-item">
                  <span onClick={() => removeLicense(license.id)} className="has-text-danger">
                    Delete license
                  </span>
                </a>
              </div>
            )}
            Trigger={({ onClick }) => (
              <a className="table-button" onClick={onClick}>
                <svg width="4" height="18" fill="none" viewBox="0 0 4 18" xmlns="http://www.w3.org/2000/svg">
                  <path
                    stroke="#999999"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M1 9C1 9.55228 1.44772 10 2 10C2.55228 10 3 9.55228 3 9C3 8.44772 2.55228 8 2 8C1.44772 8 1 8.44772 1 9Z"
                  />
                  <path
                    stroke="#999999"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M1 16C1 16.5523 1.44772 17 2 17C2.55228 17 3 16.5523 3 16C3 15.4477 2.55228 15 2 15C1.44772 15 1 15.4477 1 16Z"
                  />
                  <path
                    stroke="#999999"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M1 2C1 2.55228 1.44772 3 2 3C2.55228 3 3 2.55228 3 2C3 1.44772 2.55228 1 2 1C1.44772 1 1 1.44772 1 2Z"
                  />
                </svg>
              </a>
            )}
          />
        </div>
      </div>
      <div className="table-cell">{formatTableDate(license.attributes.created_at)}</div>
      <div className="table-cell">{member ? formatTableDate(member.attributes.assigned_at) : "..."}</div>
      <div className="table-cell">
        {member ? (
          <button
            type="button"
            onClick={() => unassignLicense(license)}
            className="button is-danger is-small is-outlined"
          >
            Unassign
          </button>
        ) : (
          <button
            type="button"
            className="button is-small is-black"
            onClick={() => toggleShowAssignLicenseModal(license)}
          >
            Assign
          </button>
        )}
      </div>
    </div>
  );
};

License.propTypes = {
  index: PropTypes.number.isRequired,
  removeLicense: PropTypes.func.isRequired,
  unassignLicense: PropTypes.func.isRequired,
  member: PropTypes.instanceOf(Object).isRequired,
  license: PropTypes.instanceOf(Object).isRequired,
  toggleShowAssignLicenseModal: PropTypes.func.isRequired
};

export default License;
