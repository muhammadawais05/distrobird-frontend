import pluralize from "pluralize";

import { stringToNames } from "../object";
import { countries } from "../../config/countries";

export const extractChargeData = values => {
  const {
    name,
    card,
    email,
    amount,
    item_id,
    password,
    recurring,
    phone_number,
    interval_unit,
    interval_count,
    item_amount_id,
    custom_form_fields,
    cover_transaction_fee
  } = values;
  const chargeData = {
    custom_data: {},
    cover_transaction_fee
  };
  custom_form_fields.forEach(form_field => {
    chargeData.custom_data[form_field.label] =
      form_field.field_type === "select"
        ? form_field.answer.value
        : form_field.answer;
  });
  const items = {};
  items[item_id] = {};
  if (item_amount_id) {
    items[item_id].item_amount_id = item_amount_id;
  } else {
    items[item_id].amount = amount * 100;
  }
  if (recurring) {
    items[item_id].recurring = true;
    items[item_id].interval_count = interval_count;
    items[item_id].interval_unit = interval_unit.value;
  }
  chargeData.items = items;
  const names = stringToNames(name);
  chargeData.first_name = names.firstName;
  chargeData.last_name = names.lastName;
  chargeData.email = email;
  chargeData.phone_number = phone_number;
  if (password) chargeData.password = password;
  if (card) chargeData.card_id = card.id;
  return chargeData;
};

export const intervalUnitObject = {
  day: { label: "Day(s)", value: "day" },
  week: { label: "Week(s)", value: "week" },
  month: { label: "Month(s)", value: "month" },
  year: { label: "Year(s)", value: "year" }
};

export const intervalUnits = Object.values(intervalUnitObject);

export const intervalUnitVerbs = {
  monthly: "month",
  yearly: "year",
  weekly: "week",
  daily: "day"
};

export const recurringText = (count, unit) => {
  return `${count === 1 ? "" : `${count} `} ${pluralize(
    intervalUnitVerbs[unit],
    count
  )}}`;
};

const defaultValues = {
  name: "",
  email: "",
  zip: undefined,
  city: undefined,
  item: undefined,
  card: undefined,
  state: undefined,
  recurring: false,
  new_password: "",
  amount: undefined,
  address: undefined,
  password: undefined,
  country: countries[0],
  custom_form_fields: [],
  interval_unit: undefined,
  interval_count: undefined,
  cover_transaction_fee: false
};

export const initialValues = (paymentForm, items, itemAmounts) => {
  const initialValues = { ...defaultValues };
  const itemsArray = Object.values(items);
  if (itemsArray.length === 1) {
    const item = itemsArray[0];
    initialValues.item_id = item.id;
    const {
      interval_unit,
      interval_count,
      item_amount_ids,
      payment_frequency
    } = item.attributes;
    if (item_amount_ids.length) {
      const item_amount_id = item_amount_ids[0];
      const item_amount = itemAmounts[item_amount_id];
      initialValues.item_amount_id = item_amount_id;
      initialValues.amount = item_amount.attributes.amount / 100.0;
    }
    item.custom_form_fields = [];
    const recurring = payment_frequency === "recurring_payment";
    if (recurring) {
      initialValues.recurring = true;
      initialValues.interval_count = interval_count;
      initialValues.interval_unit =
        intervalUnitObject[intervalUnitVerbs[interval_unit]];
    }
  }
  paymentForm.attributes.custom_form_fields.forEach(custom_field => {
    if (custom_field.disabled) return;
    const field = { ...custom_field };
    if (custom_field.field_type === "select") {
      field.answer = custom_field.options[0];
    } else if (custom_field.field_type === "radio") {
      field.answer = custom_field.options[0].value;
    }
    initialValues.custom_form_fields.push(field);
  });
  return initialValues;
};

export const parseResponse = response => {
  const data = {
    items: {},
    itemAmounts: {},
    paymentForm: null
  };

  if (response.payment_form) {
    data.paymentForm = Object.values(response.payment_form)[0];
  }

  if (response.item) {
    Object.values(response.item).forEach(item => {
      data.items[item.id] = item;
    });
  }

  if (response.item_amount) {
    Object.values(response.item_amount).forEach(item_amount => {
      data.itemAmounts[item_amount.id] = item_amount;
    });
  }

  return data;
};
