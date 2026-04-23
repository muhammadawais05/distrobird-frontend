import PropTypes from "prop-types";

import TaskStats from "./taskStats";
import Dropdown from "../../../components/dropdowns/dropdown";
import { TASK_TYPE_TABS, TASK_DATE_STATUS_FILTER_TABS } from "../../../lib/resourceUtil/task";

const TaskHeader = ({ tabs, auth, taskStats, createTask, isValidating, toggleTaskIndex, setTaskSortingParams }) => {
  const handleSort = (column, value) => {
    setTaskSortingParams({ columnName: column, columnValue: value });
  };

  const renderTasksDateStatusTabs = () => {
    return (
      <Dropdown
        contentWrapperClassName="dropdown-menu task-owner is-opened"
        Child={({ closeDropdown }) => (
          <div className="dropdown-content">
            {Object.values(TASK_DATE_STATUS_FILTER_TABS).map((item) => (
              <a
                key={item.value}
                className="dropdown-item"
                onClick={() => {
                  handleSort("due_date_time", item.value);
                  closeDropdown();
                }}
              >
                <span className="filter-option">{item.label}</span>
                <i className="fas fa-check fa-sm" />
              </a>
            ))}
          </div>
        )}
        Trigger={({ onClick }) => (
          <button
            type="button"
            onClick={onClick}
            aria-haspopup="true"
            aria-controls="dropdown-menu3"
            className="button is-outlined dropdown-trigger"
          >
            <span>
              {TASK_DATE_STATUS_FILTER_TABS[tabs.due_date_time] === undefined
                ? tabs.due_date_time
                : TASK_DATE_STATUS_FILTER_TABS[tabs.due_date_time].label}
            </span>
            <span className="icon is-small">
              <i className="fas fa-angle-down" />
            </span>
          </button>
        )}
      />
    );
  };

  const renderTabs = () => {
    return (
      <Dropdown
        Trigger={({ onClick }) => (
          <button
            type="button"
            onClick={onClick}
            aria-haspopup="true"
            aria-controls="dropdown-menu3"
            className="button is-outlined dropdown-trigger"
          >
            <span>{TASK_TYPE_TABS[tabs.task_type].label}</span>
            <span className="icon is-small">
              <i className="fas fa-angle-down" />
            </span>
          </button>
        )}
        Child={({ closeDropdown }) => (
          <div role="menu" id="dropdown-menu" className="dropdown-menu task-owner is-opened">
            <div className="dropdown-content">
              {Object.values(TASK_TYPE_TABS).map((item) => (
                <a
                  key={item.value}
                  className="dropdown-item"
                  onClick={() => {
                    handleSort("task_type", item.value);
                    closeDropdown();
                  }}
                >
                  <span className="filter-option">{item.label}</span>
                  <i className="fas fa-check fa-sm" />
                </a>
              ))}
            </div>
          </div>
        )}
      />
    );
  };

  return (
    <>
      <header className="slideout-header level">
        <div className="level-left">
          <div className="level-item tasks-title">Tasks</div>
        </div>
        <div className="level-right header-actions">
          <div onClick={() => toggleTaskIndex()} className="level-item close-button" />
        </div>
      </header>

      <div className="task-filters-wrapper">
        <div className="filters-wrapper-actions">
          <div className="dropdown">{renderTabs()}</div>
          <div className="dropdown">{renderTasksDateStatusTabs()}</div>
          <button type="button" onClick={createTask} className="button create-task-btn is-dark">
            <svg width={12} height={12} viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5.5 0.5V5.5H0.5V6.5H5.5V11.5H6.5V6.5H11.5V5.5H6.5V0.5H5.5Z" fill="white" />
            </svg>
          </button>
        </div>
        <TaskStats auth={auth} taskStats={taskStats} isValidating={isValidating} />
      </div>
    </>
  );
};

TaskHeader.defaultProps = {
  taskStats: undefined
};

TaskHeader.propTypes = {
  createTask: PropTypes.func.isRequired,
  taskStats: PropTypes.instanceOf(Object),
  isValidating: PropTypes.bool.isRequired,
  toggleTaskIndex: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  tabs: PropTypes.instanceOf(Object).isRequired,
  setTaskSortingParams: PropTypes.func.isRequired
};

export default TaskHeader;
