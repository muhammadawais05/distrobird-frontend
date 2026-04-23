import PropTypes from "prop-types";

const SubscriptionsFooter = ({ numberOfSubscriptions, numberOfSelectedSubscriptions }) => (
  <section className="actions-bar">
    <div className="level">
      <div className="level-left">
        <div className="level-item">
          <button type="button" className="button is-outlined">
            Add to Campaign
          </button>
        </div>
        <div className="level-item">
          <button type="button" className="button is-outlined">
            Add to Group
          </button>
        </div>
        <div className="level-item">
          <button type="button" className="button is-outlined">
            Export Data
          </button>
        </div>
        <div className="level-item selection">
          {`${numberOfSelectedSubscriptions} of ${numberOfSubscriptions} selected`}
        </div>
      </div>
    </div>
  </section>
);

SubscriptionsFooter.propTypes = {
  numberOfSubscriptions: PropTypes.number.isRequired,
  numberOfSelectedSubscriptions: PropTypes.number.isRequired
};

export default SubscriptionsFooter;
