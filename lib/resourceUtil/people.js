import dayjs from "dayjs";
import { Field } from "react-final-form";

import Image from "../../components/image";
import { stripValueObject, titleize } from "../object";
import TextInput from "../../components/inputs/textInput";
import DatePicker from "../../components/inputs/datePicker";
import selectInput from "../../components/inputs/selectInput/selectInput";
import { BOOLEAN_OPTIONS, BOOLEAN_OPTIONS_OBJECT } from "../../config/form";

const EMPTY_ARRAY = [];

export const slideoutTabs = ["About", "Site Visit"];

export const mergeVariablesParams = {
  cursor: "",
  per_page: "all",
  normalize: false,
  type: "for_people_custom_attrs",
  category: ["people", "channels"]
};

export const existingMergeVariablesParams = {
  cursor: "",
  per_page: "all",
  normalize: false,
  category: ["people"],
  type: "for_people_custom_attrs"
};

export const mergeVariableToBulderAttr = (variable) => ({
  iconKey: "UserIcon",
  valueFormat: "primitive",
  resource: variable.attributes.category,
  name: variable.attributes.data_key_name,
  dataType: variable.attributes.data_type,
  resourceKey: variable.attributes.category,
  relation: variable.attributes.config.relation,
  resourceName: titleize(variable.attributes.category),
  additional_columns: variable.attributes.config.additional_columns,
  attributeKey: variable.attributes.data_key || variable.attributes.data_key_name // Some channels attrs like email/phone number have different data key and name
});

// Accepts person object and an array of channels for which to extract email/phone number
// Note it doesnt defer to default channels... it just loops through.
export const getPersonDefaultInfo = (person, channels, clearbitData) => {
  const data = {};

  if (person) {
    data.colorCode = person.attributes.color_code;
    data.name = person.attributes.full_name || person.attributes.name || "";
  }

  if (channels?.length) {
    channels.forEach((channel) => {
      data.country = channel.attributes.country;
      data[channel.attributes.channel_type === "email" ? "email" : "phone_number"] =
        channel.attributes?.data?.national_format || channel.attributes.channel;
      data[channel.attributes.channel_type === "email" ? "email_id" : "phone_number_id"] = parseInt(channel.id, 10);
    });
  }

  if (clearbitData) data.imageUrl = clearbitData.attributes?.email_data?.avatar;
  if (data.name) data.initial = data.name[0];

  return data;
};

export const getNameForTag = (channel, personData) => {
  if (channel && personData?.[channel.attributes.person_id]) {
    let name = personData[channel.attributes.person_id].attributes.full_name;
    if (name) name = `${name} - `;
    return { id: channel.id, name: `${name}${channel.attributes.channel}` };
  }
  return null;
};

export const getImageOrIcon = (
  data,
  imgClass = "table-contact-avatar customer",
  iconClass = "customer table-contact-avatar avatar-placeholder"
) =>
  data.imageUrl ? (
    <Image alt="" src={data.imageUrl} className={imgClass} />
  ) : (
    <div className={iconClass} style={{ backgroundColor: data.colorCode }}>
      {data.initial?.toUpperCase() || "#"}
    </div>
  );

const formatDateValue = (date, fieldName, change) => {
  change(fieldName, dayjs(date[0]).format("YYYY-MM-DD"));
};

const validateField = (value) => {
  if (!value) return "A value is required";
};

const validateNumberField = (value) => {
  if (!/^(?!-0(\.0+)?$)-?(0|[1-9]\d*)(\.\d+)?$/.test(value)) return "Please enter a number";
};

const onNumberFieldChange = (event, fieldName, change) => {
  // https://stackoverflow.com/questions/2811031/decimal-or-numeric-values-in-regular-expression-validation/39399503#39399503 with some extra alternatives
  // allow - , -0, -0. or -1.
  const value = event.target.value.trim();
  if (!value.length || /^(-)$|^-?(0|[1-9]\d*)[.]?$|^-?(0|[1-9]\d*)(\.\d+)?$/.test(value)) {
    change(fieldName, value);
  }
};

const getStringField = (fieldName) => {
  return (
    <Field
      type="text"
      name={fieldName}
      placeholder="Value"
      component={TextInput}
      className="input-text"
      validate={validateField}
      validateFields={EMPTY_ARRAY}
    />
  );
};

const getNumberField = (fieldName, change) => {
  return (
    <Field
      type="text"
      name={fieldName}
      placeholder="Value"
      component={TextInput}
      className="input-text"
      validateFields={EMPTY_ARRAY}
      validate={validateNumberField}
      onChange={(e) => onNumberFieldChange(e, fieldName, change)}
    />
  );
};

const getBooleanField = (fieldName) => {
  return (
    <Field
      name={fieldName}
      placeholder="Value"
      component={selectInput}
      validate={validateField}
      className="select-option"
      options={BOOLEAN_OPTIONS}
    />
  );
};

const getDateField = (fieldName, change) => {
  const newDate = new Date();
  return (
    <div className="static-input-group ">
      <div className="static-content left">Date</div>
      <Field
        value={newDate}
        name={fieldName}
        placeholder="Value"
        component={DatePicker}
        validate={validateField}
        validateFields={EMPTY_ARRAY}
        options={{ dateFormat: "Y-m-d" }}
        className="input-text static-left time-input"
        onChange={(date) => formatDateValue(date, fieldName, change)}
      />
    </div>
  );
};

export const getInitialValue = (dataType, value) => {
  if (dataType === "Boolean") {
    return BOOLEAN_OPTIONS_OBJECT[value || true];
  } else if (dataType === "Date") {
    return value
      ? dayjs.unix(value).format("YYYY-MM-DD") // dayjs will use user's local/computer time
      : new Date();
  }

  return value;
};

export const renderField = (dataType, fieldName, change) => {
  if (dataType === "String") return getStringField(fieldName);
  else if (dataType === "Boolean") return getBooleanField(fieldName);
  else if (dataType === "Date") return getDateField(fieldName, change);
  else if (dataType === "Number") return getNumberField(fieldName, change);
};

export const updatePersonData = (updatePerson, resource, values, resourceType, updateResource) =>
  updatePerson(values).then((res) => {
    // Persist all current resource data from parent component and just append the updates.
    // This prevents having to know about/preload/override any data already fetched from parent component
    if (res[resourceType]) {
      const attrs = Object.values(res[resourceType])[0].attributes;
      const newResource = {
        [resource.id]: {
          ...resource,
          attributes: { ...resource.attributes, ...attrs }
        }
      };
      updateResource({ [resourceType]: newResource }, false);
    }
  });

export function valuesToHeaders(values, attributes) {
  return Object.keys(attributes).reduce(
    (obj, header) => {
      if (values[`enable-${header}`]) {
        obj.mappings[header] = values[`field-${header}`] ? values[`field-${header}`].value : header;
        obj.data_types[obj.mappings[header]] = values[`type-${header}`].value;
      }
      return obj;
    },
    { mappings: {}, data_types: {} }
  );
}

export function valuesToCustomData(values) {
  let data = {};
  let length = 0;

  // we get to loop once .. yay!
  if (values.custom_data) length = values.custom_data.length;
  if (values.new_custom_data && values.new_custom_data.length > length) length = values.new_custom_data.length;

  if (length) {
    data = { custom_data: {}, data_types: {} };
    let val;
    for (let index = 0; index < length; index += 1) {
      if (values.custom_data) {
        val = values.custom_data[index];
        if (val && val.attribute && val.value) {
          data.data_types[val.attribute.value] = val.attribute.data_type;
          val = stripValueObject(val);
          data.custom_data[val.attribute] = val.value.trim();
        }
      }
      if (values.new_custom_data) {
        val = values.new_custom_data[index];
        if (val && val.type && val.attribute && val.value) {
          val = stripValueObject(val);
          data.data_types[val.attribute] = val.type;
          data.custom_data[val.attribute] = val.value.trim();
        }
      }
    }
  }
  return data;
}
