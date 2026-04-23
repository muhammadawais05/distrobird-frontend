import PropTypes from "prop-types";

const Nav = ({ currentTab, tabs, setCurrentTab }) => {
  return (
    <div className="tabs">
      <ul>
        {Object.keys(tabs).map((tab) => (
          <li key={tab} className={`${tab === currentTab ? "is-active" : ""}`}>
            <a onClick={() => setCurrentTab(tab)}>{tabs[tab].label}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

Nav.propTypes = {
  currentTab: PropTypes.string.isRequired,
  setCurrentTab: PropTypes.func.isRequired,
  tabs: PropTypes.instanceOf(Object).isRequired
};

export default Nav;
