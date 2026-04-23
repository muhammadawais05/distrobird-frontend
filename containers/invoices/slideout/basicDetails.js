import PropTypes from "prop-types";
import { Field } from "react-final-form";

import Items from "./items";
import Customer from "./customer";
import InvoiceNumber from "./number";
import Recipients from "./recipients";
import TextInput from "../../../components/inputs/textInput";
import AdditionalFees from "../../../components/payment/additionalFees";

const BasicDetails = ({
  auth,
  form,
  online,
  fetchingData,
  onNumberBlur,
  generateNumber,
  canCreatePerson,
  organizationStat,
  setOnAsyncValidation,
  setIsAsyncValidatingNumberState
}) => {
  return (
    <>
      <div className="input-group">
        <label className="input-label">
          <div className="label-text">Invoice title</div>
        </label>
        <Field
          name="title"
          className="input-text"
          component={TextInput}
          validate={value => (value ? undefined : "Required")}
        />
      </div>
      <InvoiceNumber
        form={form}
        onNumberBlur={onNumberBlur}
        generateNumber={generateNumber}
        setOnAsyncValidation={setOnAsyncValidation}
        setIsAsyncValidatingNumberState={setIsAsyncValidatingNumberState}
      />
      <Customer
        form={form}
        auth={auth}
        online={online}
        fetchingData={fetchingData}
        canCreatePerson={canCreatePerson}
      />
      <Recipients
        auth={auth}
        online={online}
        fetchingData={fetchingData}
        canCreatePerson={canCreatePerson}
      />
      <Items
        auth={auth}
        form={form}
        online={online}
        organizationStat={organizationStat}
      />
      <div className="input-group">
        <AdditionalFees form={form} />
      </div>
    </>
  );
};

BasicDetails.defaultProps = {
  fetchingData: false
};

BasicDetails.propTypes = {
  fetchingData: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  onNumberBlur: PropTypes.func.isRequired,
  generateNumber: PropTypes.func.isRequired,
  canCreatePerson: PropTypes.bool.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  setOnAsyncValidation: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired,
  setIsAsyncValidatingNumberState: PropTypes.func.isRequired
};

export default BasicDetails;
