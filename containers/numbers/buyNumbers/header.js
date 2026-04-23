import PropTypes from "prop-types";
import { connect } from "react-redux";

import { isEnterKeyEvent } from "../../../lib/object";

const BuyNumbersHeader = ({ tabs, closeModal, currentTab, setCurrentTab }) => {
  const onEnter = (e) => isEnterKeyEvent(e) && closeModal();

  return (
    <header className="relay-modal-header-extented">
      <div className="custom-tab-container">
        <ul className="custom-tabs">
          {tabs.map((tab) => (
            <li
              key={tab}
              onClick={() => setCurrentTab(tab)}
              className={`custom-tab-item ${tab === currentTab ? "active" : ""}`}
            >
              <a>{tab}</a>
            </li>
          ))}
        </ul>
      </div>
      <div className="buy-numbers-side-content-header" />

      <div tabIndex={0} role="button" onKeyUp={onEnter} onClick={closeModal} className="close-button" />
    </header>
  );
};

const mapStateToProps = ({ balance: { balance } }) => ({ balance });

BuyNumbersHeader.propTypes = {
  closeModal: PropTypes.func.isRequired,
  currentTab: PropTypes.string.isRequired,
  setCurrentTab: PropTypes.func.isRequired,
  tabs: PropTypes.instanceOf(Array).isRequired
};

export default connect(mapStateToProps, {})(BuyNumbersHeader);
