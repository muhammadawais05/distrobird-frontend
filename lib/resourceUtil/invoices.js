import dayjs from "dayjs";
import { timeZonesObject } from "../../config/timeZones";

import { formatFloat } from "../object";
import { getPersonDefaultInfo } from "./people";

export const reminderUnitOptionsObject = {
  on_due_date: { label: "on due date", value: "on_due_date" },
  before_due_date: {
    label: "day(s) before due date",
    value: "before_due_date"
  },
  after_due_date: {
    label: "day(s) after due date",
    value: "after_due_date"
  }
};

export const reminderUnitOptions = Object.values(reminderUnitOptionsObject);

export const defaultItem = {
  amounts: [],
  qty: "",
  amount: "",
  id: "",
  item_amount_id: "",
  addNewItem: false,
  allow_customer_specify_different_amount: true
};

export const defaultReminder = { unit: reminderUnitOptions[0] };

export const tabFields = [
  ["title", "number", "invoice_items", "person", "recipients"],
  [
    "message",
    "send_via_sms",
    "send_via_email",
    "send_at",
    "due_at",
    "request_address"
  ],
  ["invoice_reminders"],
  ["send_email_confirmation", "send_sms_confirmation", "sms_confirmation"]
];

const defaultValues = {
  items: [defaultItem],
  recipients: [],
  send_via_email: true,
  send_via_sms: false,
  request_address: false,
  enable_reminders: false,
  message: "",
  reminders: [defaultReminder],
  send_email_confirmation: false,
  send_sms_confirmation: false,
  sms_confirmation: "",
  charge_additional_fee: false,
  additional_fees: []
};

export const invoiceInitialValues = invoice => {
  if (invoice) {
    const { attributes } = invoice;
    const initialValues = {
      title: attributes.title,
      number: attributes.number,
      due_at: attributes.due_at_raw
        ? new Date(attributes.due_at_raw)
        : undefined,
      send_at: attributes.send_at_raw
        ? new Date(attributes.send_at_raw)
        : undefined,
      send_via_sms: attributes.send_via_sms,
      send_via_email: attributes.send_via_email,
      request_address: attributes.request_address,
      sms_confirmation: attributes.sms_confirmation,
      enable_reminders: attributes.enable_reminders,
      show_support_email: attributes.show_support_email,
      message: attributes.message || defaultValues.message,
      show_support_address: attributes.show_support_address,
      send_sms_confirmation: attributes.send_sms_confirmation,
      charge_additional_fee: attributes.charge_additional_fee,
      send_email_confirmation: attributes.send_email_confirmation,
      show_support_phone_number: attributes.show_support_phone_number,
      additional_fees: attributes.additional_fees?.map(
        ({ name, type, value }) => ({
          name,
          type,
          value: type === "amount" ? value / 100.0 : value
        })
      )
    };
    if (attributes.timezone) {
      initialValues.timezone = timeZonesObject[attributes.timezone];
    }
    return initialValues;
  }
  return defaultValues;
};

export const modalInitialValues = (channel, person, clearbitData) => ({
  person: {
    value: channel.id,
    name: person.attributes.full_name,
    channel: channel.attributes.channel,
    colorCode: person.attributes.color_code,
    person_id: channel.attributes.person_id,
    initial: (person.attributes.full_name || "")[0],
    imageUrl: clearbitData.attributes?.email_data?.avatar
  },
  items: [defaultItem]
});

export const modalFinalValues = values => {
  const params = {
    type: "for_inboxes",
    title: values.title,
    number: values.number,
    person_id: values.person.person_id
  };
  params.invoice_items = values.items.map(item => {
    const invoice_item = {};
    invoice_item.item_id = item.item_id;
    invoice_item.quantity = item.qty;
    if (typeof item.amount === "object") {
      if (item.amount.id) {
        invoice_item.item_amount_id = item.amount.id;
        invoice_item.amount = null;
      } else {
        invoice_item.amount = item.amount.value * 100;
        invoice_item.item_amount_id = null;
      }
    } else {
      invoice_item.amount = item.amount * 100;
      invoice_item.item_amount_id = null;
    }
    return invoice_item;
  });

  return params;
};

export const invoiceFinalValues = (values, id) => {
  const params = { id };
  params.title = values.title;
  params.number = values.number;
  params.message = values.message || "";
  params.send_via_sms = values.send_via_sms;
  params.person_id = values.person.person_id;
  params.send_via_email = values.send_via_email;
  params.request_address = values.request_address;
  params.show_support_email = values.show_support_email;
  params.show_support_address = values.show_support_address;
  params.show_support_phone_number = values.show_support_phone_number;
  const send_at = Array.isArray(values.send_at)
    ? values.send_at[0]
    : values.send_at;
  const due_at = Array.isArray(values.due_at)
    ? values.due_at[0]
    : values.due_at;
  if (send_at) {
    params.send_at = dayjs(send_at).format("YYYY-MM-DD HH:mm");
  }
  if (due_at) {
    params.due_at = dayjs(due_at).format("YYYY-MM-DD HH:mm");
  }
  if (send_at || due_at) {
    params.timezone = values.timezone.value;
  }
  params.enable_reminders = values.enable_reminders;
  if (values.enable_reminders) {
    params.invoice_reminders_attributes = values.reminders.map(value => {
      const reminder = {};
      reminder.id = value.id;
      reminder.unit = value.unit.value;
      if (["before_due_date", "after_due_date"].includes(value.unit.value)) {
        reminder.num_of_days = parseInt(value.num_of_days);
      }
      reminder.message = value.message || "";
      return reminder;
    });
  }
  params.invoice_items = values.items.map(item => {
    const invoice_item = {};
    invoice_item.item_id = item.item_id;
    invoice_item.quantity = item.qty;
    if (typeof item.amount === "object") {
      if (item.amount.id) {
        invoice_item.item_amount_id = item.amount.id;
        invoice_item.amount = null;
      } else {
        invoice_item.amount = item.amount.value * 100;
        invoice_item.item_amount_id = null;
      }
    } else {
      invoice_item.amount = item.amount * 100;
      invoice_item.item_amount_id = null;
    }
    return invoice_item;
  });
  params.invoice_people = values.recipients.map(({ person_id }) => {
    return { person_id };
  });
  params.send_sms_confirmation = values.send_sms_confirmation;
  params.send_email_confirmation = values.send_email_confirmation;
  params.charge_additional_fee = values.charge_additional_fee;
  if (values.send_sms_confirmation)
    params.sms_confirmation = values.sms_confirmation;
  if (values.charge_additional_fee) {
    params.additional_fees = values.additional_fees.map(
      ({ name, type, value }) => ({
        type,
        name,
        value: type === "amount" ? value * 100 : formatFloat(value)
      })
    );
  } else {
    params.additional_fees = [];
  }
  return params;
};

export const setPerson = response => {
  const invoice = Object.values(response.invoice)[0];
  const person = response.person[invoice.attributes.person_id];
  const clearbitData =
    response.clearbit_data?.[person.attributes.clearbit_data_id];
  const defaultChannels = person.attributes.default_channel_ids.map(
    id => response.channel[id]
  );
  const channelInfo = getPersonDefaultInfo(
    person,
    defaultChannels,
    clearbitData
  );
  const data = {
    person_id: person.id,
    name: channelInfo.name,
    initial: channelInfo.initial,
    imageUrl: channelInfo.imageUrl,
    colorCode: channelInfo.colorCode
  };
  if (channelInfo.email) {
    data.channel = channelInfo.email;
    data.value = channelInfo.email_id;
  } else if (channelInfo.phone_number) {
    data.channel = channelInfo.phone_number;
    data.value = channelInfo.phone_number_id;
  }
  return data;
};

export const setReminders = invoice_reminder => {
  return Object.values(invoice_reminder).map(({ attributes }) => {
    const reminder = { ...attributes };
    reminder.unit = reminderUnitOptionsObject[attributes.unit];
    return reminder;
  });
};

export const setRecipients = response => {
  return Object.values(response.invoice_person).map(ip => {
    const person = response.person[ip.attributes.person_id];
    const clearbitData =
      response.clearbit_data?.[person.attributes.clearbit_data_id];
    const defaultChannels = person.attributes.default_channel_ids.map(
      id => response.channel[id]
    );
    const channelInfo = getPersonDefaultInfo(
      person,
      defaultChannels,
      clearbitData
    );
    const data = {
      person_id: person.id,
      name: channelInfo.name,
      initial: channelInfo.initial,
      imageUrl: channelInfo.imageUrl,
      colorCode: channelInfo.colorCode
    };
    if (channelInfo.email) {
      data.channel = channelInfo.email;
      data.value = channelInfo.email_id;
    } else if (channelInfo.phone_number) {
      data.channel = channelInfo.phone_number;
      data.value = channelInfo.phone_number_id;
    }
    return data;
  });
};

export const setItems = ({ item, item_amount, invoice_item }) => {
  return Object.values(invoice_item).map(({ attributes }) => {
    const value = { ...attributes };
    const {
      attributes: {
        name,
        item_amount_ids,
        allow_customer_specify_different_amount
      }
    } = item[attributes.item_id];
    value.qty = attributes.quantity;
    value.invoice_item_id = attributes.id;
    value.name = name;
    value.allow_customer_specify_different_amount = allow_customer_specify_different_amount;
    value.amounts = {};
    const { item_amount_id } = value;

    // generate options for amounts dropdown
    item_amount_ids.forEach(id => {
      const { attributes } = item_amount[id];
      const label = attributes.amount / 100;
      value.amounts[label] = {
        label,
        id: attributes.id,
        value: attributes.id,
        amount: attributes.amount
      };
    });

    if (value.amount) {
      let invoice_amount = (value.amount / 100.0).toFixed(2);

      invoice_amount = formatFloat(invoice_amount);

      if (item_amount_ids.length) {
        value.amount = {
          value: invoice_amount,
          label: `${invoice_amount}`
        };
      } else {
        value.amount = invoice_amount;
      }
    } else {
      const invoice_item_amount = item_amount[item_amount_id];
      if (invoice_item_amount) {
        value.amount = {
          id: invoice_item_amount.attributes.id,
          value: invoice_item_amount.attributes.id,
          amount: invoice_item_amount.attributes.amount,
          label: formatFloat(
            (invoice_item_amount.attributes.amount / 100.0).toFixed(2)
          )
        };
      }
    }
    return value;
  });
};

export const invoiceAmounts = (items, additionalFees) => {
  const amount = items.reduce((total, item) => {
    if (!item.qty) return total;
    if (item.amount) {
      if (typeof item.amount === "object") {
        if (item.amount.amount) {
          return total + item.amount.amount * item.qty;
        }
        return total + item.amount.value * 100 * item.qty;
      }
      return total + item.amount * 100 * item.qty;
    }
    return total;
  }, 0);

  const additionalFee = additionalFees.reduce((total, fee) => {
    if (!fee.value) return total;
    if (fee.type === "amount") return total + parseFloat(fee.value) * 100;
    if (fee.type === "percent") {
      return total + (parseFloat(fee.value) * amount) / 100.0;
    }
    return total;
  }, 0);

  return {
    amount: (amount / 100.0).toFixed(2),
    additionalFee: (additionalFee / 100.0).toFixed(2),
    total: ((amount + additionalFee) / 100.0).toFixed(2)
  };
};

export const parseResponse = response => {
  const data = {
    items: {},
    person: null,
    invoice: null,
    itemAmounts: {},
    invoiceItems: {},
    organization: null,
    support_email: null,
    support_phone_number: null
  };

  if (response.organization) {
    data.organization = Object.values(response.organization)[0];
  }

  if (response.invoice) {
    data.invoice = Object.values(response.invoice)[0];
    data.loading = false;
  }

  if (response.person) {
    data.person = Object.values(response.person)[0];
  }

  if (response.number) {
    data.support_phone_number = Object.values(response.number)[0];
  }

  if (response.email_inbox) {
    data.support_email = Object.values(response.email_inbox)[0];
  }

  if (response.invoice_item) {
    Object.values(response.invoice_item).forEach(invoiceItem => {
      data.invoiceItems[invoiceItem.id] = invoiceItem;
    });
  }

  if (response.item) {
    Object.values(response.item).forEach(item => {
      data.items[item.id] = item;
    });
  }

  if (response.item_amount) {
    Object.values(response.item_amount).forEach(itemAmount => {
      data.itemAmounts[itemAmount.id] = itemAmount;
    });
  }

  return data;
};
