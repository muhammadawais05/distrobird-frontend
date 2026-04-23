import PropTypes from "prop-types";
import { useState } from "react";

import Logout from "./logout";
import Image from "../../../components/image";
import AddNewCardToggle from "./addNewCardToggle";
import { cardImageLabel } from "../../../lib/object";
import { cardImages } from "../../../lib/resourceUtil/cards";
import SelectField from "../../../components/fields/selectField";

const Cards = ({ form, user, cards, logout, values }) => {
  const { card } = values;
  const cardsArray = Object.values(cards);

  const [addNewCard, setAddNewCard] = useState(false);

  return (
    <>
      <div className="payment-user-details">
        <Image
          alt=""
          src={
            user.attributes.picture[0]
              ? user.attributes.picture[0].url
              : "https://tinyfac.es/data/avatars/26CFEFB3-21C8-49FC-8C19-8E6A62B6D2E0-200w.jpeg"
          }
          className="payment-user-avatar"
        />
        <div className="payment-user-details-child">
          <div className="payment-user-details-top">
            <p className="payment-user-name">{user.attributes.name}</p>
            {card ? <p>Pay with</p> : <Logout logout={logout} />}
          </div>
          <div className="payment-user-details-bottom">
            <p className="payment-user-email">{user.attributes.email}</p>
            {card ? (
              <div className="payment-card-details">
                <Image
                  alt={card.attributes.brand}
                  className="payment-card-type-img"
                  src={`/images/${cardImages[cardImageLabel(card.attributes.brand)]}.svg`}
                />
                <p className="payment-card-container">
                  <span className="payment-card-type">{card.attributes.type}</span>
                  <span className="payment-card-number">{` x-${card.attributes.last_four}`}</span>
                </p>
              </div>
            ) : (
              ""
            )}
          </div>
        </div>
      </div>
      {card ? <Logout logout={logout} /> : ""}
      <div className="space-top">
        <div className="input-group">
          {!addNewCard && cardsArray.length > 1 ? (
            <SelectField
              name="card"
              options={cardsArray}
              getOptionValue={(card) => card.id}
              getOptionLabel={(card) => `${card.attributes.brand} x-${card.attributes.last_four}`}
            />
          ) : (
            ""
          )}
          {cardsArray.length ? (
            <AddNewCardToggle form={form} cards={cardsArray} addNewCard={addNewCard} setAddNewCard={setAddNewCard} />
          ) : (
            ""
          )}
        </div>
      </div>
    </>
  );
};

Cards.propTypes = {
  logout: PropTypes.func.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  user: PropTypes.instanceOf(Object).isRequired,
  cards: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default Cards;
