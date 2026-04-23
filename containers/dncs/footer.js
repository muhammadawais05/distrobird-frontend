import PropTypes from "prop-types";

const Footer = ({ handleDelete, checkedItems, count }) => {
  return (
    <section className="actions-bar">
      <div className="actions-bar-bg">
        <div className="level">
          <div className="level-left">
            <div className="level-item">
              <button type="button" onClick={handleDelete} className="button is-dark is-rounded">
                Delete
              </button>
            </div>
            <div className="level-item selection">{`${checkedItems.size} of ${count} selected`}</div>
          </div>
        </div>
      </div>
    </section>
  );
};

Footer.propTypes = {
  count: PropTypes.number.isRequired,
  handleDelete: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired
};

export default Footer;
