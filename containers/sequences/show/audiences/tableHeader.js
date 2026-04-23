import PropTypes from "prop-types";

import Checkbox from "../../../../components/inputs/checkbox";

const TableHeader = ({ selectAll, onSelectAll, attrsToDisplay }) => {
  return (
    <div className="table-header">
      <div className="table-row">
        <div className="table-cell">
          <Checkbox name="all" onChange={onSelectAll} checked={selectAll} />
        </div>
        <div className="table-cell" key="name">
          Name
        </div>
        <div className="table-cell" key="email">
          Email
        </div>
        <div className="table-cell" key="phone_number">
          Phone Number
        </div>
        <div className="table-cell" key="created_at">
          Date
        </div>
        <div className="table-cell" key="created_at">
          Current step
        </div>
        <div className="table-cell" key="created_at">
          Last engagement
        </div>
        <div className="table-cell" key="created_at">
          Status
        </div>
        {attrsToDisplay.map((attr) => (
          <div className="table-cell" key={`custom-data-${attr}`}>
            {attr}
          </div>
        ))}
      </div>
    </div>
  );
};

TableHeader.propTypes = {
  selectAll: PropTypes.bool.isRequired,
  onSelectAll: PropTypes.func.isRequired,
  attrsToDisplay: PropTypes.instanceOf(Array).isRequired
};

export default TableHeader;
