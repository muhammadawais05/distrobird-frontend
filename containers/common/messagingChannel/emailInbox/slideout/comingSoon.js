const ComingSoon = () => {
  return (
    <div className="input-group disabled">
      <label className="input-label" htmlFor="email-service-level-alerts">
        <span className="label-text">
          Service level alerts
          <span className="input-disc-tag">Coming soon</span>
        </span>
      </label>
      <p className="input-info-text">
        Set a metric to base your service level on
      </p>
      <div className="input-sub-group">
        <label className="input-label" htmlFor="sla-email-receiving">
          Inbound emails are to be answered within
        </label>
        <div className="static-input-group">
          <input
            type="text"
            disabled=""
            id="sla-email-receiving"
            className="input-text static-right"
          />
          <div className="static-content right">secs</div>
        </div>
      </div>
      <div className="input-sub-group">
        <label className="input-label" htmlFor="email-sla-threshold">
          Notify admin when the service level drops below
        </label>
        <div className="static-input-group">
          <input
            disabled=""
            type="text"
            id="email-sla-threshold"
            className="input-text static-right"
          />
          <div className="static-content right">%</div>
        </div>
      </div>
      <div className="input-sub-group">
        <label className="input-label" htmlFor="email-sla-notifications-toggle">
          <div className="toggle-block">
            <div className="toggle">
              <input
                disabled=""
                type="checkbox"
                className="check"
                id="email-sla-notifications-toggle"
              />
              <b className="b switch" />
              <b className="b track" />
            </div>
            <label htmlFor="" className="toggle-text">
              &nbsp;
            </label>
          </div>
          <span className="left-text">Enable notifications</span>
        </label>
        <div className="radio-button-group y-axis" id="email-sla-notifications">
          <div className="radio-button-wrapper">
            <input
              disabled=""
              type="radio"
              className="radio-button"
              id="email-sla-notification-admins"
            />
            <label
              className="radio-button-label"
              htmlFor="email-sla-notification-admins"
            >
              Notify all admins
            </label>
          </div>
          <div className="radio-button-wrapper">
            <input
              disabled=""
              type="radio"
              className="radio-button"
              id="email-sla-notification-members"
            />
            <label
              className="radio-button-label"
              htmlFor="email-sla-notification-members"
            >
              Notify all team members
            </label>
          </div>
          <div className="radio-button-wrapper">
            <input
              disabled=""
              type="radio"
              className="radio-button"
              id="email-sla-notification-specific"
            />
            <label
              className="radio-button-label"
              htmlFor="email-sla-notification-specific"
            >
              Notify specific team members
            </label>
          </div>
          <div className="input-sub-group offset">
            <input
              id=""
              type="text"
              disabled=""
              className="input-text "
              placeholder="Enter team member's name"
            />
            <a className="form-link addition">+ Add new team member</a>
          </div>
        </div>
        <div className="input-sub-group">
          <label className="input-label" htmlFor="email-sla-notifications-pref">
            <span className="label-text">Notification preferences</span>
          </label>
          <div className="checkbox-group-wrapper is-flex">
            <div className="checkbox-group">
              <input
                disabled=""
                type="checkbox"
                className="checkbox"
                id="email-pref-email"
              />
              <label className="checkbox-label" htmlFor="email-pref-email">
                Email
              </label>
            </div>
            <div className="checkbox-group">
              <input
                disabled=""
                type="checkbox"
                id="email-pref-sms"
                className="checkbox"
              />
              <label className="checkbox-label" htmlFor="email-pref-sms">
                SMS
              </label>
            </div>
            <div className="checkbox-group">
              <input
                disabled=""
                type="checkbox"
                className="checkbox"
                id="email-pref-in-app"
              />
              <label className="checkbox-label" htmlFor="email-pref-in-app">
                In-app
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ComingSoon;
