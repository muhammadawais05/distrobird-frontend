import PropTypes from "prop-types";
import { Field } from "react-final-form";

import EmailField from "../../../../fields/email";
import Image from "../../../../../../components/image";
import PhoneNumberField from "../../../../fields/phoneNumber";
import tooltipIconImage from "../../../../../../public/images/tooltip-icon.svg";
import SelectInput from "../../../../../../components/inputs/selectInput/selectInput";

const CHANNELS = [
  { value: "email", label: "Email address" },
  { value: "phone_number", label: "Phone number" }
];

const Component = ({
  auth,
  form,
  error,
  values,
  errors,
  online,
  setError,
  isStacked,
  setOnAsyncValidation,
  setIsAsyncValidatingChannel
}) => {
  return (
    <>
      <label className="input-label" htmlFor="channels-select">
        <div className="label-text">Channels</div>
        <div className="tooltip-group">
          <Image className="tooltip-icon" src={tooltipIconImage} alt="tooltip icon" />
          <div className="tooltip-content">
            You can add multiple emails and/or phone numbers to a contact. If you do so, specify which email or number
            you'd like to use as the primary
            <div className="tooltip-content-ext" />
          </div>
        </div>
      </label>
      {error?.detail && <p className="error-toast">{error.detail}</p>}
      <div className={`for-search-pattern ${isStacked ? "is-stacked" : "sm"}`}>
        <Field
          type="text"
          options={CHANNELS}
          name="channel_type"
          id="channels-select"
          component={SelectInput}
          className="input-select"
          defaultValue={CHANNELS[0]}
          onChange={(val) => {
            form.resetFieldState("channel");
            form.change("channel", undefined);
            form.change("channel_type", val);
            setError();
          }}
        />
        <div className="h-2">&nbsp;</div>
        {values.channel_type?.value === "phone_number" ? (
          <PhoneNumberField
            auth={auth}
            form={form}
            online={online}
            errors={errors}
            values={values}
            setOnAsyncValidation={setOnAsyncValidation}
            setIsAsyncValidating={setIsAsyncValidatingChannel}
          />
        ) : (
          <EmailField
            auth={auth}
            form={form}
            online={online}
            errors={errors}
            setOnAsyncValidation={setOnAsyncValidation}
            setIsAsyncValidating={setIsAsyncValidatingChannel}
          />
        )}
      </div>
    </>
  );
};

Component.propTypes = {
  isStacked: false,
  error: undefined,
  setOnAsyncValidation: undefined
};

Component.propTypes = {
  isStacked: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  setError: PropTypes.func.isRequired,
  error: PropTypes.instanceOf(Object),
  setOnAsyncValidation: PropTypes.func,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  errors: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  setIsAsyncValidatingChannel: PropTypes.func.isRequired
};

export default Component;
