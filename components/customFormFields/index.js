import PropTypes from "prop-types";
import { FieldArray } from "react-final-form-arrays";

import CustomField from "./customField";
import { fieldTypeOptions } from "../../lib/resourceUtil/products";

const PaymentFormCustomFieldsTab = ({
  form,
  fieldName,
  editTitle,
  addbuttonText
}) => (
  <FieldArray name={fieldName}>
    {({ fields }) => (
      <>
        {fields.map((field, index) => (
          <CustomField
            form={form}
            key={field}
            field={field}
            index={index}
            fields={fields}
            editTitle={editTitle}
          />
        ))}
        <div className="input-group">
          <button
            type="button"
            onClick={() => {
              fields.push({
                label: "",
                options: [],
                enabled: true,
                required: false,
                field_type: fieldTypeOptions[0]
              });
            }}
            className="button is-outlined is-dashed"
          >
            {addbuttonText}
          </button>
        </div>
      </>
    )}
  </FieldArray>
);

PaymentFormCustomFieldsTab.propTypes = {
  editTitle: PropTypes.string.isRequired,
  fieldName: PropTypes.string.isRequired,
  addbuttonText: PropTypes.string.isRequired,
  form: PropTypes.instanceOf(Object).isRequired
};

export default PaymentFormCustomFieldsTab;
