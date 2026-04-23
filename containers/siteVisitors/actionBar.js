import PropTypes from "prop-types";

import { downloadDataToFile } from "../../lib/object";

const ActionBar = ({ csvData, totalSize, checkedItems, getCheckedIds, resetCheckboxes }) => {
  const exportData = () => {
    downloadDataToFile(csvData(getCheckedIds()), "site_visitors.csv");
    resetCheckboxes();
  };

  return (
    <section className="actions-bar">
      <div className="actions-bar-bg">
        <div className="level delete-level">
          <div className="level-left del-btn-level-left">
            <div className="level-item">
              <button type="button" onClick={exportData} className="button is-link">
                Export
              </button>
            </div>
            <div className="level-item selection">{`${checkedItems.size} of ${totalSize} selected`}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

ActionBar.propTypes = {
  csvData: PropTypes.func.isRequired,
  totalSize: PropTypes.number.isRequired,
  getCheckedIds: PropTypes.func.isRequired,
  resetCheckboxes: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Object).isRequired
};

export default ActionBar;
