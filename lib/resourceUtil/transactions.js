export const refundReasonsObject = {
  duplicate: { label: "Duplicate transaction", value: "duplicate" },
  fraudulent: { label: "Fraudulent transaction", value: "fraudulent" },
  requested_by_customer: {
    label: "Requested by customer",
    value: "requested_by_customer"
  }
};

export const refundReasons = Object.values(refundReasonsObject);

export const getPersonOption = (person) => ({
  id: person.id,
  value: person.id,
  email: person.attributes.email,
  name: person.attributes.full_name,
  phone_number: person.attributes.phone_number,
  label: `${person.attributes.email}${
    person.attributes.phone_number ? ` - ${person.attributes.phone_number}` : ""
  }`
});

export const extractChargeData = (values) => {
  const { card, item, amount, channel, pre_authorize, item_amount_id } = values;
  const chargeData = { pre_authorize };
  chargeData.channel_id = channel.value;
  const items = {};
  items[item.id] = {};
  if (item_amount_id) {
    items[item.id].item_amount_id = item_amount_id;
  } else {
    items[item.id].amount = amount * 100;
  }
  chargeData.items = items;
  if (card) chargeData.card_id = card.id;
  return chargeData;
};

export const paymentSources = {
  invoice: "Invoice",
  dashboard: "Dashboard",
  widget: "Payment form"
};
