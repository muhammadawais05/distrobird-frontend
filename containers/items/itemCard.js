import PropTypes from "prop-types";
import { numberWithCommas } from "../../lib/number";

const ItemCard = ({ remove, item, classes, amount }) => {
  return (
    <>
      <img
        alt="product icon"
        className={classes.icon}
        src="https://img.icons8.com/ultraviolet/40/000000/price-tag.png"
      />
      <div className={classes.details}>
        <h6 className={classes.name}>{`${
          amount ? `${numberWithCommas(amount)} - ` : ""
        }${item.name}`}</h6>
        <p className={classes.desc}>{item.description}</p>
        <div onClick={remove} className="delete-entry" />
      </div>
    </>
  );
};

ItemCard.defaultProps = {
  amount: null
};

ItemCard.propTypes = {
  amount: PropTypes.number,
  remove: PropTypes.func.isRequired,
  item: PropTypes.instanceOf(Object).isRequired,
  classes: PropTypes.instanceOf(Object).isRequired
};

export default ItemCard;
