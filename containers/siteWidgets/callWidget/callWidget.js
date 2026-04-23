import PropTypes from "prop-types";

const CallWidget = ({ enabled }) => (
  <div className="settings-block ">
    <div className="settings-block-header input-group">
      <h6 className="header-text">
        <b>Call widget</b>
      </h6>
      <div className="right is-flex">
        <div className="toggle-block is-marginless">
          <div className="toggle">
            <input
              id="widget-feature-toggle-5"
              type="checkbox"
              className="check"
            />
            <b className="b switch" />
            <b className="b track" />
          </div>
          <label htmlFor="widget-feature-toggle-5" className="toggle-text">
            &nbsp;
          </label>
        </div>
        <button
          type="button"
          className="button is-outlined"
          disabled={!enabled}
        >
          Add new
        </button>
      </div>
    </div>
    <div className="settings-block-body input-group">
      <div className="settings-group">
        <div className="body-content">
          <div className="table-options-wrapper">
            <div className="table-options-group level">
              <div className="level-left filters-section has-text delete-people">
                <div className="level-item">
                  <p className="filter-text">
                    {enabled
                      ? "View all prospects found"
                      : "You don’t have call widget enabled"}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

CallWidget.defaultProps = {
  enabled: false
};

CallWidget.propTypes = {
  enabled: PropTypes.bool
};

export default CallWidget;
