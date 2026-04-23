import PropTypes from "prop-types";

const Tab = ({ tabs, currentTab, setCurrentTab }) => {
  return (
    <div className="slideout-nav">
      <div className="tabs">
        <ul>
          {tabs.map((tab, index) => (
            <li key={tab} data-tab={index + 1} className={`${currentTab === tab ? "is-active" : ""}`}>
              <a onClick={() => setCurrentTab(tab)}>{tab}</a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

Tab.propTypes = {
  currentTab: PropTypes.string.isRequired,
  setCurrentTab: PropTypes.func.isRequired,
  tabs: PropTypes.instanceOf(Array).isRequired
};

export default Tab;
