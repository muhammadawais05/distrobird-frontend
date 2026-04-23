import { FieldArray } from "react-final-form-arrays";

import ShowField from "../../../components/customFormFields/show";

const CustomFormFields = () => (
  <FieldArray name="custom_form_fields">
    {({ fields }) => (
      <>
        {fields.map((field, index) => {
          const value = fields.value[index];
          if (!value.enabled) return <></>;

          return (
            <div className="input-group" key={field}>
              <ShowField field={field} value={value} />
            </div>
          );
        })}
      </>
    )}
  </FieldArray>
);

export default CustomFormFields;
