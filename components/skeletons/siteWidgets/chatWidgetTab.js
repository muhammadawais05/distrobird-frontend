import Skeleton from "react-loading-skeleton";

const chatWidgetTab = () => {
  return (
    <div className="team-settings-wrapper" style={{ height: "70vh" }}>
      <div className="profile-settings-wrapper">
        <div className="settings-form-container">
          <div className="settings-form-inner settings-form-inner-wider">
            <h3 className="settings-tab-title">SMS &amp; call chat</h3>
            <p className="filter-text">
              Assign a team member whose number all new messages &amp; call will be routed to
            </p>
            <br />
            <div className="widget-assign-card">
              <div className="widget-assign-head-info">
                <Skeleton width={32} height={32} className="avatar-container" />
                <div className="widget-flex-container-item">
                  <b>
                    <Skeleton width={100} height={15} />
                  </b>
                  <div>
                    <span className="text-muted">
                      <Skeleton width={100} height={15} />
                    </span>
                  </div>
                  <Skeleton width={150} height={45} className="button is-outlined is-rounded positioned" />
                  <div />
                </div>
              </div>
              <hr className="settings-widget-divider" />
              <div className="settings-toggle-wrapper">
                <div className="toggle-block is-marginless">
                  <Skeleton width={100} height={15} />
                </div>
                <div className="toggle-block is-marginless">
                  <Skeleton width={100} height={15} />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default chatWidgetTab;
