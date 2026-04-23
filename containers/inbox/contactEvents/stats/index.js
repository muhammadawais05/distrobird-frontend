import PropTypes from "prop-types";

const Component = ({}) => {
  return (
    <div className="conversation-filter-menu ">
      <div className="conversation-filter-inner">
        <div className="filter-stat-group">
          <h3 className="data-head">455</h3>
          <p className="data-text">Total Calls</p>
        </div>
        <div className="filter-stat-group">
          <h3 className="data-head">400</h3>
          <p className="data-text">Inbound Calls</p>
        </div>
        <div className="filter-stat-group">
          <h3 className="data-head">55</h3>
          <p className="data-text">Outbound Calls</p>
        </div>
        <div className="filter-stat-group">
          <h3 className="data-head">26m34s</h3>
          <p className="data-text">Avg. Talk Time</p>
        </div>
        <div className="filter-stat-group">
          <h3 className="data-head">4m3s</h3>
          <p className="data-text">Avg. Wait Time</p>
        </div>
        <div className="filter-stat-group">
          <h3 className="data-head">455</h3>
          <p className="data-text">Total Emails</p>
        </div>
        <div className="filter-stat-group">
          <h3 className="data-head">400</h3>
          <p className="data-text">Inbound Emails</p>
        </div>
        <div className="filter-stat-group">
          <h3 className="data-head">55</h3>
          <p className="data-text">Outbound Emails</p>
        </div>
        <div className="filter-stat-group">
          <h3 className="data-head">26m34s</h3>
          <p className="data-text">Avg. Response time</p>
        </div>
        <div className="filter-stat-group">
          <h3 className="data-head">455</h3>
          <p className="data-text">Total Texts</p>
        </div>
        <div className="filter-stat-group">
          <h3 className="data-head">400</h3>
          <p className="data-text">Inbound Texts</p>
        </div>
        <div className="filter-stat-group">
          <h3 className="data-head">55</h3>
          <p className="data-text">Outbound Texts</p>
        </div>
        <div className="filter-stat-group">
          <h3 className="data-head">26m34s</h3>
          <p className="data-text">Avg. Response time</p>
        </div>
        <div className="filter-stat-group">
          <h3 className="data-head">455</h3>
          <p className="data-text">Total Notifications</p>
        </div>
      </div>
      <div className="filter-scroll-action left">
        <i className="fas fa-chevron-left"></i>
      </div>
      <div className="filter-scroll-action right">
        <i className="fas fa-chevron-right"></i>
      </div>
    </div>
  );
};

Component.propTypes = {
  // Props
};

export default Component;
