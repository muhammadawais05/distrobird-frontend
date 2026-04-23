import PropTypes from "prop-types";

const Footer = ({
  submit,
  nextTab,
  prevTab,
  disabled,
  tabLength,
  currentTabIndex
}) => {
  const onClick = () => {
    (currentTabIndex === tabLength - 1 ? submit : nextTab)();
  };

  return (
    <footer className="form-footer level">
      <div className="level-left">
        <div className="level-item">
          {currentTabIndex > 0 && (
            <button
              type="button"
              onClick={prevTab}
              className="back button is-small is-outlined"
            >
              Back
            </button>
          )}
        </div>
      </div>
      <div className="level-right">
        <div className="level-item">
          <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            className="next button is-small is-link"
          >
            {currentTabIndex === tabLength - 1 ? "Save" : "Next"}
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
  tabLength: PropTypes.number.isRequired,
  currentTabIndex: PropTypes.number.isRequired
};

export default Footer;
