import PropTypes from "prop-types";

const AddNewCardToggle = ({ form, cards, addNewCard, setAddNewCard }) => {
  const toggleCardField = () => {
    setAddNewCard(!addNewCard);
    form.change("card", addNewCard ? cards[0] : undefined);
  };

  return (
    <div className="input-sub-group">
      <a className="payment-addition-link" onClick={toggleCardField}>
        {addNewCard ? "- Use existing card" : "+ Add new card"}
      </a>
    </div>
  );
};

AddNewCardToggle.propTypes = {
  addNewCard: PropTypes.bool.isRequired,
  setAddNewCard: PropTypes.func.isRequired,
  cards: PropTypes.instanceOf(Array).isRequired,
  form: PropTypes.instanceOf(Object).isRequired
};

export default AddNewCardToggle;
