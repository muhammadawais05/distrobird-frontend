import PropTypes from "prop-types";
import { Field } from "react-final-form";

import Image from "../../../../components/image";
import { cardImageLabel } from "../../../../lib/object";
import { cardImages } from "../../../../lib/resourceUtil/cards";
import SuspenseComponent from "../../../../components/suspense";
import TextInput from "../../../../components/inputs/textInput";
import StripeCard from "../../../../components/payment/stripeCard";
import SelectField from "../../../../components/fields/selectField";

const Card = ({ cardError, values, form, fetching, auth }) => {
  const cards = values.customer?.cards || [];
  const cardLength = cards.length;
  const card = values.card;

  const addNewCard = () => form.change("card", undefined);

  const useExistingCard = () => form.change("card", cards[0]);

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      skeleton={() => <></>}
      data={fetching ? undefined : {}}
      component={() => (
        <>
          <div className="input-group">
            <label className="input-label">
              <div className="label-text">Card Details</div>
            </label>
            {!card && (
              <>
                <Field
                  name="name"
                  component={TextInput}
                  className="input-text"
                  placeholder="Name on card"
                  validate={(val) => (val?.trim() ? undefined : "Required")}
                />
                <StripeCard cardError={cardError} />
              </>
            )}
            {!!(cardLength && card) && (
              <>
                <SelectField name="card" options={cards} className="select-option" />
              </>
            )}
            {!!card && (
              <a onClick={addNewCard} className="form-link addition">
                + Add new card
              </a>
            )}
            {!card && !!cardLength && (
              <a onClick={useExistingCard} className="form-link addition">
                Use existing card
              </a>
            )}
          </div>
          {card ? (
            <div className="relay-modal-list charge-list input-group">
              <Image
                alt="card icon"
                className="relay-modal-list-icon-lg"
                src={`/images/${cardImages[cardImageLabel(card.brand)]}.svg`}
              />
              <div className="relay-modal-list-details">
                <h6 className="relay-modal-list-title">{`xxxx xxxx xxxx ${card.last_four}`}</h6>
                <div className="relay-modal-list-info-wrapper">
                  <p className="relay-modal-list-info">
                    Card Type: <span className="relay-modal-list-info-desc">{card.brand}</span>
                  </p>
                </div>
              </div>
            </div>
          ) : (
            <></>
          )}
        </>
      )}
    />
  );
};

Card.defaultProps = {
  cardError: null
};

Card.propTypes = {
  cardError: PropTypes.string,
  fetching: PropTypes.bool.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default Card;
