import PropTypes from "prop-types";
import { useRef } from "react";
import { Field } from "react-final-form";

import NumbersSearch from "../../numbers/numbersSearch";
import { phoneNumberIsValid } from "../../../lib/object";
import TagInput from "../../../components/inputs/tagInput";
import PhoneNumberField from "../../../components/fields/phoneNumberField";

const DELIMITERS = [","];

const SmsField = ({ online, auth, values, form }) => {
  const disableTagInput = useRef({ disabled: "disabled" });
  const numbersSearchParams = useRef({
    type: "for_like_number_for_member"
  });

  const onAddition = () => {
    if (phoneNumberIsValid("test_phone_number")) {
      form.change("phone_numbers", {
        ...(values.phone_numbers || {}),
        [values.test_phone_number]: true
      });
    }
  };

  const handleDelete = (idx) => {
    const phoneNumbers = { ...values.phone_numbers };
    delete phoneNumbers[Object.keys(phoneNumbers)[idx]];
    form.change("phone_numbers", phoneNumbers);
  };

  return (
    <>
      <div className="input-group">
        <label className="input-label">
          <div className="label-text">Source phone number</div>
        </label>
        <Field
          searchable
          auth={auth}
          cacheOptions
          name="source"
          online={online}
          component={NumbersSearch}
          params={numbersSearchParams.current}
          placeholder="Select source phone number"
        />
      </div>
      <div className="input-group">
        <label className="input-label">
          <div className="label-text">Destination phone number(s)</div>
        </label>
        <div className="is-flex macro-numbers">
          <PhoneNumberField
            change={form.change}
            name="test_phone_number"
            placeholder="Phone Number"
            inputClassName="input-text"
          />
          <button
            type="button"
            onClick={onAddition}
            className="button is-outlined"
            disabled={!phoneNumberIsValid("test_phone_number")}
          >
            Add
          </button>
        </div>
        {!!Object.keys(values.phone_numbers || {}).length && (
          <div className="input-sub-group">
            <Field
              allowNew
              type="text"
              placeholder=""
              id="send-test-sms"
              name="phone_numbers"
              component={TagInput}
              className="input-text"
              handleDelete={handleDelete}
              additionalDelimiters={DELIMITERS}
              inputAttributes={disableTagInput.current}
              // TODO id is required? using name as a fallback in tagInput
              tags={Object.keys(values.phone_numbers || {}).map(
                (phoneNumber) => ({
                  name: phoneNumber
                })
              )}
            />
          </div>
        )}
      </div>
    </>
  );
};

SmsField.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default SmsField;
