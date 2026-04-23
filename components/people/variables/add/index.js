import has from "lodash/has";
import PropTypes from "prop-types";
import { useRef, useState, useEffect } from "react";

import Modal from "./modal";
import Slideout from "./slideout";
import { doNothing } from "../../../../lib/object";
import { renderField } from "../../../../lib/resourceUtil/people";
import { ALL_RESERVED_ATTRIBUTES } from "../../../../config/form";

const AddVariable = ({ type, data, callback, setLoading, initialValues }) => {
  const variablesBykey = useRef({});
  const [mergeVariables, setMergeVariables] = useState([]);

  useEffect(() => {
    if (data?.data?.data) {
      const fieldOptions = [];
      variablesBykey.current = data?.data?.data.reduce((obj, variable, index) => {
        fieldOptions.push({
          value: variable.attributes.data_key_name,
          data_type: variable.attributes.data_type,
          label: `${variable.attributes.data_key_name} (${variable.attributes.data_type})`
        });
        // Track the index of all field options so it is easy to modify fieldOptions
        obj[variable.attributes.data_key_name] = index;
        return obj;
      }, {});
      setMergeVariables(fieldOptions); // options should always exist
      if (setLoading) setLoading(false);
    }
  }, [data?.data?.data, setLoading]);

  const onSubmit = doNothing;

  const onExistingAttributeChange = (value, form, attributeField, valueField, values, index) => {
    form.change(attributeField, value);

    const prevVal = values.custom_data[index];
    if (prevVal && prevVal.attribute && prevVal.attribute.data_type !== value.data_type) {
      form.change(valueField, undefined);
      form.resetFieldState(valueField);
    }

    const newMergeVariables = [...mergeVariables];

    if (prevVal && prevVal.attribute)
      newMergeVariables[variablesBykey.current[prevVal.attribute.value]].isDisabled = false;
    if (value) newMergeVariables[variablesBykey.current[value.value]].isDisabled = true;

    setMergeVariables(newMergeVariables);
  };

  const onRemoveExistingAttribute = (fields, index) => {
    const attr = fields.remove(index);
    // re-enable dropdown option if any
    if (attr && attr.attribute) {
      const newMergeVariables = [...mergeVariables];
      newMergeVariables[variablesBykey.current[attr.attribute.value]].isDisabled = false;
      setMergeVariables(newMergeVariables);
    }
  };

  const onNewAttributeTypeChange = (value, form, typeField, valueField, values, index) => {
    form.change(typeField, value);
    // Cannot call reset on field state if the field is hidden and the value is field is hidden if attribute field has no value
    if (has(values.new_custom_data[index], "value")) {
      form.change(valueField, undefined);
      form.resetFieldState(valueField);
    }
  };

  const validateExistingAttributeField = (value) => {
    if (!value) return "A value is required";
  };

  const validateNewAttributeField = (value, values, fieldIndex) => {
    if (!value) {
      return "A title is required";
    }

    const val = value.trim();
    if (ALL_RESERVED_ATTRIBUTES[val]) {
      return "Enter a non-reserved attribute";
    } else if (variablesBykey.current[val]) {
      return "Enter a non-existing attribute";
    } else if (
      // can optimize by storing all value as object keys on input blur
      values.new_custom_data.some(
        (elem, aryIndex) => fieldIndex !== aryIndex && elem && elem.attribute && elem.attribute.trim() === val
      )
    ) {
      return "New attribute name is duplicated";
    }
  };

  return type === "modal" ? (
    <Modal
      callback={callback}
      onSubmit={onSubmit}
      renderField={renderField}
      mergeVariables={mergeVariables}
      onNewAttributeTypeChange={onNewAttributeTypeChange}
      onExistingAttributeChange={onExistingAttributeChange}
      onRemoveExistingAttribute={onRemoveExistingAttribute}
      validateNewAttributeField={validateNewAttributeField}
      validateExistingAttributeField={validateExistingAttributeField}
    />
  ) : (
    <Slideout
      callback={callback}
      onSubmit={onSubmit}
      renderField={renderField}
      initialValues={initialValues}
      mergeVariables={mergeVariables}
      onNewAttributeTypeChange={onNewAttributeTypeChange}
      onExistingAttributeChange={onExistingAttributeChange}
      onRemoveExistingAttribute={onRemoveExistingAttribute}
      validateNewAttributeField={validateNewAttributeField}
      validateExistingAttributeField={validateExistingAttributeField}
    />
  );
};

AddVariable.defaultProps = {
  data: undefined,
  initialValues: {},
  setLoading: undefined
};

AddVariable.propTypes = {
  setLoading: PropTypes.func,
  type: PropTypes.string.isRequired,
  data: PropTypes.instanceOf(Object),
  callback: PropTypes.func.isRequired,
  initialValues: PropTypes.instanceOf(Object)
};

export default AddVariable;
