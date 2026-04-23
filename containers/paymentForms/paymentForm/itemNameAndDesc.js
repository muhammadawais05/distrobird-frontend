import PropTypes from "prop-types";

const ItemNameAndDesc = ({ item }) => (
  <div className="payment-item-name-desc">
    <h6 className="payment-item-name">{item.attributes.name}</h6>
    <p className="payment-item-desc">{item.attributes.description}</p>
  </div>
);

ItemNameAndDesc.propTypes = {
  item: PropTypes.objectOf(PropTypes.any).isRequired
};

export default ItemNameAndDesc;
