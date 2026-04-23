import PropTypes from "prop-types";
import { useState } from "react";

import EditField from "./edit";
import Preview from "./preview";

const CustomField = ({ form, index, field, fields, editTitle }) => {
  const fieldValue = fields.value[index];

  const [edit, setEdit] = useState(!fieldValue.label);

  return edit ? (
    <EditField
      form={form}
      index={index}
      fields={fields}
      fieldName={field}
      editTitle={editTitle}
      fieldValue={fieldValue}
      showField={() => setEdit(false)}
    />
  ) : (
    <Preview
      index={index}
      fieldValue={fieldValue}
      editField={() => setEdit(true)}
    />
  );
};

CustomField.propTypes = {
  index: PropTypes.number.isRequired,
  field: PropTypes.string.isRequired,
  editTitle: PropTypes.string.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  fields: PropTypes.instanceOf(Object).isRequired
};

export default CustomField;
