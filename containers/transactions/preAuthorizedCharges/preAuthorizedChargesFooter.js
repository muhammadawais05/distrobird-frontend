import PropTypes from "prop-types";

const PreAuthorizedChargesFooter = ({
  numberOfCharges,
  numberOfSelectedCharges
}) => (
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
          {`${numberOfSelectedCharges} of ${numberOfCharges} selected`}
        </div>
      </div>
    </div>
  </section>
);

PreAuthorizedChargesFooter.propTypes = {
  numberOfCharges: PropTypes.number.isRequired,
  numberOfSelectedCharges: PropTypes.number.isRequired
};

export default PreAuthorizedChargesFooter;
