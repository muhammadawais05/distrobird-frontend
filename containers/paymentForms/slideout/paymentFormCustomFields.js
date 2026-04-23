import PropTypes from "prop-types";

import CustomFormFields from "../../../components/customFormFields";

const PaymentFormCustomFields = ({ form }) => (
  <CustomFormFields
    form={form}
    editTitle="Custom field"
    fieldName="custom_form_fields"
    addbuttonText="+ Add Custom Field"
  />
);

PaymentFormCustomFields.propTypes = {
  form: PropTypes.instanceOf(Object).isRequired
};

export default PaymentFormCustomFields;
