import PropTypes from "prop-types";

const Messenger = ({ enabled }) => (
  <div className="settings-block ">
    <div className="settings-block-header">
      <h6 className="header-text">
        <b>Messenger</b>
      </h6>
      <div className="right is-flex">
        <div className="toggle-block is-marginless">
          <div className="toggle">
            <input
              id="widget-feature-toggle-1"
              type="checkbox"
              className="check"
            />
            <b className="b switch" />
            <b className="b track" />
          </div>
          <label htmlFor="widget-feature-toggle-1" className="toggle-text">
            &nbsp;
          </label>
        </div>
        <button
          type="button"
          className="button is-outlined"
          disabled={!enabled}
        >
          Edit settings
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
                      : "You don’t have call Messenger enabled"}
                  </p>
                </div>
              </div>
            </div>
          </div>
          {enabled && (
            <div className="table-wrapper">
              <div className="table no-checkboxes is-fullwidth is-hoverable">
                <div className="table-header">
                  <div className="table-row">
                    <div className="table-cell">Message reply time</div>
                    <div className="table-cell">Routing</div>
                    <div className="table-cell">Email requirement</div>
                  </div>
                </div>
                <div className="table-body">
                  <div className="table-row">
                    <div className="table-cell">
                      The team typically replies in a few minutes
                    </div>
                    <div className="table-cell">Team members</div>
                    <div className="table-cell">Always</div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  </div>
);

Messenger.defaultProps = {
  enabled: false
};

Messenger.propTypes = {
  enabled: PropTypes.bool
};

export default Messenger;
