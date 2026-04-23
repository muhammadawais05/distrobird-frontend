import PropTypes from "prop-types";

const CreateInvoiceFooter = ({
  submit,
  nextTab,
  prevTab,
  disabled,
  tabLength,
  currentTab
}) => (
  <footer className="form-footer level">
    <div className="level-left">
      <div className="level-item">
        {currentTab > 0 ? (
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
          disabled={disabled}
          className="next button is-small is-link"
          onClick={() => (currentTab < tabLength - 1 ? nextTab() : submit())}
        >
          {currentTab < tabLength - 1 ? "Next" : "Submit"}
        </button>
      </div>
    </div>
  </footer>
);

CreateInvoiceFooter.propTypes = {
  submit: PropTypes.func.isRequired,
  nextTab: PropTypes.func.isRequired,
  prevTab: PropTypes.func.isRequired,
  disabled: PropTypes.bool.isRequired,
  tabLength: PropTypes.number.isRequired,
  currentTab: PropTypes.number.isRequired
};

export default CreateInvoiceFooter;
