import PropTypes from "prop-types";

const Tabs = ({ currentTab, setCurrentTab }) => {
  return (
    <div className="dropdown-menu-tab">
      <a
        onClick={() => setCurrentTab("script")}
        className={`dropdown-menu-tab-item${
          currentTab == "script" ? " active" : ""
        }`}
      >
        Script
      </a>
      <a
        onClick={() => setCurrentTab("disposition")}
        className={`dropdown-menu-tab-item${
          currentTab == "disposition" ? " active" : ""
        }`}
      >
        Disposition/Playbook
      </a>
    </div>
  );
};

Tabs.propTypes = {
  currentTab: PropTypes.string.isRequired,
  setCurrentTab: PropTypes.func.isRequired
};

export default Tabs;
