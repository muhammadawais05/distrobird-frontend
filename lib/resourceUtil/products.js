import dayjs from "dayjs";
import { serialize as objectToFormData } from "object-to-formdata";

import CREDS from "../../config/creds";
import { formatFloat } from "../object";

export const intervalUnitVerbs = {
  day: "daily",
  week: "weekly",
  month: "monthly",
  year: "yearly"
};

export const smsIntervalUnitVerbs = {
  day: "sms_daily",
  week: "sms_weekly",
  month: "sms_monthly",
  year: "sms_yearly"
};

export const intervalUnitObject = {
  daily: { label: "Day(s)", value: "daily" },
  weekly: { label: "Week(s)", value: "weekly" },
  monthly: { label: "Month(s)", value: "monthly" },
  yearly: { label: "Year(s)", value: "yearly" }
};

export const intervalUnits = Object.values(intervalUnitObject);

export const smsIntervalUnitObject = {
  sms_daily: { label: "Day(s)", value: "sms_daily" },
  sms_weekly: { label: "Week(s)", value: "sms_weekly" },
  sms_monthly: { label: "Month(s)", value: "sms_monthly" },
  sms_yearly: { label: "Year(s)", value: "sms_yearly" }
};

export const smsIntervalUnits = Object.values(smsIntervalUnitObject);

export const paymentFrequencyObject = {
  one_time: { label: "One Time", value: "one_time" },
  recurring_payment: { label: "Recurring", value: "recurring_payment" },
  allow_customer_specify_payment_frequency: {
    label: "Allow customer to specify",
    value: "allow_customer_specify_payment_frequency"
  }
};

export const paymentFrequencies = Object.values(paymentFrequencyObject);

export const smsPaymentFrequencyObject = {
  sms_one_time: { label: "One Time", value: "sms_one_time" },
  recurring_sms_payment: { label: "Recurring", value: "recurring_sms_payment" }
};

export const smsPaymentFrequencies = Object.values(smsPaymentFrequencyObject);

export const timingUnitObject = {
  minutes: { label: "minute(s) after", value: "minutes" },
  hours: { label: "hour(s) after", value: "hours" },
  days: { label: "days(s) after", value: "days" }
};

export const timingUnits = Object.values(timingUnitObject);

export const themeOptionObject = {
  default_theme: { label: "Use default", value: "default_theme" },
  custom_theme: { label: "Custom Color", value: "custom_theme" }
};

export const themeOptions = Object.values(themeOptionObject);

export const fieldTypeOptionObject = {
  single_line: { label: "Short Input (Single Line)", value: "single_line" },
  multi_line: { label: "Long Input (Multiple Lines)", value: "multi_line" },
  number: { label: "Number", value: "number" },
  select: { label: "Multiple Choice Input (Select)", value: "select" },
  radio: { label: "Multiple Choice Input (Radio Buttons)", value: "radio" },
  checkbox: { label: "True of False (Checkbox)", value: "checkbox" }
};

export const showTotalFormatOptionsObject = {
  do_not_show: { label: "Don't show total collected", value: "do_not_show" },
  show_total_collected: {
    label: "Show only total collected",
    value: "show_total_collected"
  },
  show_total_collected_and_goal: {
    label: "Show total collected and collection goal",
    value: "show_total_collected_and_goal"
  }
};

export const showTotalFormatOptions = Object.values(
  showTotalFormatOptionsObject
);

export const fieldTypeOptions = Object.values(fieldTypeOptionObject);

export const getDate = (dateString, useMonthName = false) => {
  const date = dayjs(dateString);
  const today = dayjs();
  const yesterday = dayjs().subtract(1, "day");
  if (date.isSame(today, "d")) return "Today";
  if (date.isSame(yesterday, "d")) return "Yesterday";
  if (useMonthName) return date.format("MMM DD, YYYY");
  return date.format("DD/MM/YYYY");
};

export const getTime = dateString => {
  const date = dayjs(dateString);
  const today = dayjs();
  if (date.isSame(today, "d")) return date.fromNow();
  return date.format("hh:mm A");
};

export const itemTabFields = [
  ["name", "description", "cover_image"],
  [
    "item_amounts",
    "charge_additional_fee",
    "payment_frequency",
    "sms_payment_frequency",
    "interval_unit",
    "interval_count",
    "sms_interval_unit",
    "sms_interval_count",
    "allow_sms_payments",
    "sms_keyword",
    "show_total_format",
    "allow_customer_specify_different_amount",
    "goal"
  ],
  ["confirmations"]
];

export const paymentFormTabFields = [
  [
    "name",
    "description",
    "items",
    "collect_billing_address",
    "additional_fees",
    "allow_customer_cover_transaction_fee",
    "domain"
  ],
  ["custom_form_fields"],
  [
    "confirmation_page",
    "external_confirmation_link",
    "theme",
    "theme_color",
    "check_tos",
    "tos_link"
  ]
];

export const itemInitialValues = (item, action) => {
  const attributes = item?.attributes;
  return {
    name: attributes && action === "edit" ? attributes.name : "",
    description: attributes?.description || "",
    image: attributes?.image || [],
    cover_image: [],
    item_amounts: [{}],
    allow_customer_specify_different_amount:
      attributes?.allow_customer_specify_different_amount || false,
    payment_frequency: attributes
      ? paymentFrequencyObject[attributes.payment_frequency]
      : paymentFrequencies[0],
    interval_count: attributes?.interval_count,
    interval_unit: attributes
      ? intervalUnitObject[attributes.interval_unit]
      : undefined,
    sms_payment_frequency: attributes
      ? smsPaymentFrequencyObject[attributes.sms_payment_frequency]
      : smsPaymentFrequencies[0],
    sms_interval_count: attributes?.sms_interval_count,
    sms_interval_unit: attributes
      ? smsIntervalUnitObject[attributes.sms_interval_unit]
      : undefined,
    allow_sms_payments: attributes?.allow_sms_payments,
    sms_keyword: attributes?.sms_keyword,
    goal:
      attributes && attributes.goal
        ? formatFloat((attributes.goal / 100.0).toFixed(2))
        : undefined,
    show_total_format: attributes
      ? showTotalFormatOptionsObject[attributes.show_total_format]
      : showTotalFormatOptions[0],
    send_sms_confirmation: attributes?.send_sms_confirmation || false,
    send_email_confirmation: attributes?.send_email_confirmation || false,
    sms_confirmation: attributes?.sms_confirmation || "",
    additional_fees:
      attributes?.additional_fees.map(({ name, type, value }) => ({
        name,
        type,
        value: type === "amount" ? formatFloat(value / 100.0) : value
      })) || [],
    charge_additional_fee: attributes?.charge_additional_fee || false
  };
};

export const itemToFormData = values => {
  const {
    name,
    goal,
    cover_image,
    sms_keyword,
    description,
    item_amounts,
    interval_unit,
    interval_count,
    additional_fees,
    sms_confirmation,
    show_total_format,
    sms_interval_unit,
    payment_frequency,
    sms_interval_count,
    allow_sms_payments,
    send_sms_confirmation,
    charge_additional_fee,
    sms_payment_frequency,
    send_email_confirmation,
    allow_customer_cover_transaction_fee,
    allow_customer_specify_different_amount
  } = values;
  const params = {};
  params.name = name;
  params.description = description;
  if (cover_image[0]) params.cover_image = cover_image[0].file;
  params.payment_frequency = payment_frequency.value;
  if (payment_frequency.value === "recurring_payment") {
    params.interval_unit = interval_unit.value;
    params.interval_count = interval_count;
  }
  params.allow_sms_payments = allow_sms_payments;
  if (allow_sms_payments) {
    params.sms_keyword = sms_keyword;
    if (
      payment_frequency.value === "allow_customer_specify_payment_frequency"
    ) {
      params.sms_payment_frequency = sms_payment_frequency.value;
      if (sms_payment_frequency.value === "recurring_sms_payment") {
        params.sms_interval_unit = sms_interval_unit.value;
        params.sms_interval_count = sms_interval_count;
      }
    }
  }
  params.allow_customer_cover_transaction_fee = allow_customer_cover_transaction_fee;
  params.charge_additional_fee = charge_additional_fee;
  params.allow_customer_specify_different_amount = allow_customer_specify_different_amount;
  params.show_total_format = show_total_format.value;
  if (show_total_format.value === "show_total_collected_and_goal") {
    params.goal = parseFloat(goal) * 100;
  }
  const item_amounts_attributes = [];
  item_amounts.forEach(item_amount => {
    const { amount } = item_amount;
    if (amount) {
      item_amounts_attributes.push({ ...item_amount, amount: amount * 100 });
    }
  });
  if (item_amounts_attributes.length)
    params.item_amounts_attributes = item_amounts_attributes;
  params.send_email_confirmation = send_email_confirmation;
  params.send_sms_confirmation = send_sms_confirmation;
  if (send_sms_confirmation) params.sms_confirmation = sms_confirmation;
  params.charge_additional_fee = charge_additional_fee;
  if (charge_additional_fee) {
    params.additional_fees = additional_fees.map(({ name, type, value }) => ({
      type,
      name,
      value: type === "amount" ? value * 100 : formatFloat(value)
    }));
  } else {
    params.additional_fees = [];
  }
  params.type = "form";
  return objectToFormData(params);
};

export const paymentFormInitialValues = (paymentForm, action) => {
  const attributes = paymentForm?.attributes;
  return {
    items: attributes ? undefined : [],
    name: action === "edit" ? attributes.name : "",
    description: attributes?.description || "",
    allow_customer_cover_transaction_fee:
      attributes?.allow_customer_cover_transaction_fee || false,
    // This will be back when we support multi item payments
    // additional_fees:
    //   attributes?.additional_fees.map(({ name, type, value }) => ({
    //     name,
    //     type,
    //     value: type === "amount" ? formatFloat(value / 100.0) : value
    //   })) || [],
    // charge_additional_fee: attributes?.charge_additional_fee || false,
    collect_billing_address: attributes?.collect_billing_address || false,
    custom_form_fields:
      attributes?.custom_form_fields?.map(field => ({
        label: field.label,
        field_type: fieldTypeOptionObject[field.field_type],
        required: field.required,
        enabled: field.enabled,
        options: field.options
      })) || [],
    check_tos: attributes?.check_tos || false,
    tos_link: attributes?.tos_link,
    domain: attributes?.domain,
    confirmation_page: attributes?.confirmation_page || "in_app_confirmation",
    external_confirmation_link: attributes?.external_confirmation_link,
    theme: attributes
      ? themeOptions.find(option => option.value === attributes.theme)
      : themeOptions[0],
    theme_color: attributes?.theme_color || "#0F55EB",
    send_sms_confirmation: attributes?.send_sms_confirmation || false,
    send_email_confirmation: attributes?.send_email_confirmation || false,
    sms_confirmation: attributes?.sms_confirmation || ""
  };
};

export const paymentFormFinalValues = values => {
  const paymentForm = {};
  paymentForm.item_ids = values.items.map(item => parseInt(item.id));
  Object.keys(values).forEach(key => {
    if (key !== "items" && values[key] !== undefined) {
      if (key === "theme") {
        paymentForm[key] = values[key].value;
      } else if (key === "custom_form_fields") {
        paymentForm[key] = values[key].map(field => ({
          ...field,
          field_type: field.field_type.value,
          options: field.options
        }));
      } else if (key === "sms_confirmation") {
        if (values.send_sms_confirmation) paymentForm[key] = values[key];
      } else if (key === "additional_fees") {
        // This will be back when we support multi item payments
        // if (values.charge_additional_fee) {
        //   paymentForm[key] = values[key].map(({ name, type, value }) => ({
        //     type,
        //     name,
        //     value: type === "amount" ? value * 100 : formatFloat(value)
        //   }));
        // } else {
        //   paymentForm[key] = [];
        // }
      } else {
        paymentForm[key] = values[key];
      }
    }
  });
  return paymentForm;
};

export const additionalFeeValue = (fee, amount) => {
  if (fee.type === "percent") {
    return (fee.value * amount) / 100.0;
  } else if (fee.type === "amount") {
    return fee.value / 100.0;
  }
};

export const withTransactionFee = (
  amount,
  transaction_percent = CREDS.platFormStripePercent,
  transaction_fee = CREDS.platformStripeFee
) => {
  return ((amount + transaction_fee) / (100 - transaction_percent)) * 100.0;
};
