import PropTypes from "prop-types";

import Image from "../../../components/image";
import optionsImage from "../../../public/images/options.svg";

const InAppMessaging = ({ enabled }) => (
  <div className="settings-block ">
    <div className="settings-block-header input-group">
      <h6 className="header-text">
        <b>In-app messaging</b>
      </h6>
      <div className="right is-flex">
        <div className="toggle-block is-marginless">
          <div className="toggle">
            <input id="widget-feature-toggle-3" type="checkbox" className="check" />
            <b className="b switch" />
            <b className="b track" />
          </div>
          <label htmlFor="widget-feature-toggle-3" className="toggle-text">
            &nbsp;
          </label>
        </div>
        <button type="button" className="button is-outlined" disabled={!enabled}>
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
                      ? "View and modify In App Messaging on your widget"
                      : "You don’t have In app messaging enabled"}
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
                    <div className="table-cell">Name</div>
                    <div className="table-cell">CTA type</div>
                    <div className="table-cell">Visibility</div>
                    <div className="table-cell">Goal</div>
                    <div className="table-cell">Actions</div>
                  </div>
                </div>
                <div className="table-body">
                  <div className="table-row">
                    <div className="table-cell">New visitors messaging</div>
                    <div className="table-cell">Book meeting</div>
                    <div className="table-cell">Unknown visitors</div>
                    <div className="table-cell">Email subscription</div>
                    <div className="table-cell">
                      <div className="dropdown">
                        <div
                          className="table-options dropdown-trigger"
                          aria-haspopup="true"
                          aria-controls="dropdown-menu2"
                        >
                          <Image src={optionsImage} alt="options icon" />
                        </div>
                        <div className="table-options dropdown-menu " id="dropdown-menu2" role="menu">
                          <div className="dropdown-content">
                            <a href="#" className="dropdown-item">
                              Edit
                            </a>
                            <a href="#" className="dropdown-item">
                              Delete
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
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

InAppMessaging.defaultProps = {
  enabled: false
};

InAppMessaging.propTypes = {
  enabled: PropTypes.bool
};

export default InAppMessaging;
