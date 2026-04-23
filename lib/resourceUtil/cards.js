import { CardElement } from "@stripe/react-stripe-js";

export const cardImages = {
  visa: "visa",
  mastercard: "mastercard",
  american: "amex",
  discover: "discover",
  diners: "diners-club",
  jcb: "jcb",
  unionpay: "unionpay"
};

export const createToken = async (values, elements, stripe, onError) => {
  try {
    const extraData = {};
    extraData.name = values.name;
    if (values.address) extraData.address_line1 = values.address;
    if (values.city) extraData.address_city = values.city;
    if (values.country && values.country.value) extraData.address_country = values.country.value;
    if (values.state) extraData.address_state = values.state;
    const cardData = await stripe.createToken(elements.getElement(CardElement), extraData);
    if (cardData.error) {
      onError(cardData.error.message);
      return undefined;
    }
    return cardData;
  } catch (error) {
    onError(error);
    return undefined;
  }
};

export const cardHasExpired = (month, year) => {
  const date = new Date();
  if (year > date.getFullYear()) return false;
  if (year < date.getFullYear()) return true;

  return date.getMonth() >= month - 1;
};
