import PropTypes from "prop-types";
import { useCallback } from "react";

const Footer = ({
  tabs,
  submit,
  nextTab,
  prevTab,
  disabled,
  tabLength,
  submitting,
  currentTabIndex
}) => {
  const onClick = useCallback(() => {
    if (
      currentTabIndex === tabLength - 1 ||
      (currentTabIndex === tabLength - 2 &&
        tabs[tabLength - 1] === "Alerts & SLA")
    ) {
      submit();
    } else {
      nextTab();
    }
  }, [currentTabIndex, nextTab, submit, tabLength, tabs]);

  const saveButtonText = useCallback(() => {
    if (
      currentTabIndex === tabLength - 1 ||
      (currentTabIndex === tabLength - 2 &&
        tabs[tabLength - 1] === "Alerts & SLA")
    ) {
      return "Save";
    }
    return "Next";
  }, [currentTabIndex, tabLength, tabs]);

  return (
    <footer className="form-footer level">
      <div className="level-left">
        <div className="level-item">
          {currentTabIndex > 0 ? (
            <button
              type="button"
              onClick={prevTab}
              className="back button is-small is-outlined"
            >
              Back
            </button>
          ) : (
            ""
          )}
        </div>
      </div>
      <div className="level-right">
        <div className="level-item">
          <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            className={`next button is-small is-link${
              submitting ? " is-loading-custom" : ""
            }`}
          >
            {saveButtonText()}
          </button>
        </div>
      </div>
    </footer>
  );
};

Footer.propTypes = {
  submit: PropTypes.func.isRequired,
  nextTab: PropTypes.func.isRequired,
  prevTab: PropTypes.func.isRequired,
  disabled: PropTypes.bool.isRequired,
  submitting: PropTypes.bool.isRequired,
  tabLength: PropTypes.number.isRequired,
  tabs: PropTypes.instanceOf(Array).isRequired,
  currentTabIndex: PropTypes.number.isRequired
};

export default Footer;
