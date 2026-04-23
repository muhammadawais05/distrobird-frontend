import PropTypes from "prop-types";
import { useCallback } from "react";
import { Field } from "react-final-form";
import IntlTelInput from "react-intl-tel-input";

import useIsClient from "../hooks/useIsClient";
import useIpLookup from "../hooks/useIpLookup";

// import "react-intl-tel-input/dist/main.css"; TODO
import styles from "../css/thirdParty/intl-tel-input";

const PhoneInput = ({
  id,
  meta,
  input,
  onBlur,
  disabled,
  targetName,
  formChange,
  setCountry,
  placeholder,
  defaultValue,
  defaultCountry,
  inputClassName,
  asyncErrorMessage,
  asyncWarningMessage
}) => {
  const isClient = useIsClient();
  const { lookup } = useIpLookup();

  const blur = useCallback(
    (event) => {
      if (onBlur) onBlur(event);
      input.onBlur(event);
    },
    [onBlur, input]
  );

  const handler = useCallback(
    (status, value, countryData, number) => {
      document.getElementById(id).setAttribute("valid", status);
      formChange(targetName, number.replace(/\D/g, ""));
      if (setCountry) formChange(`${targetName}_country`, countryData.iso2);
    },
    [id, formChange, targetName, setCountry]
  );

  const flagChangeHandler = useCallback(() => {
    // If flag is selected with keypad, number field doesn't get focus and validation will not re-run
    // Validation should re-run because user can change flag after entering number
    document.getElementById(id).focus();
  }, [id]);

  const renderHiddenPhoneField = useCallback(
    (field) => {
      const {
        meta: { touched, error }
      } = field;

      if (isClient) {
        const elem = document.getElementById(id);
        if (elem) {
          elem.classList.remove("is-invalid");
          elem.classList.remove("error");
          if ((touched && error) || asyncErrorMessage.trim().length > 1) {
            elem.classList.add("is-invalid");
            elem.classList.add("error");
          } else if (asyncWarningMessage.trim().length > 1) {
            // add class  for warning;
          }
        }
      }

      return <input {...field.input} style={{ display: "none" }} />;
    },
    [meta, id, asyncErrorMessage, asyncWarningMessage]
  );

  return (
    <>
      <div>
        <IntlTelInput
          format
          fieldId={id}
          disabled={disabled}
          geoIpLookup={lookup}
          fieldName={input.name}
          onPhoneNumberBlur={blur}
          placeholder={placeholder}
          onPhoneNumberChange={handler}
          defaultCountry={defaultCountry}
          onSelectFlag={flagChangeHandler}
          preferredCountries={["ca", "us"]}
          defaultValue={defaultValue || input.value || ""}
          style={{ width: "100%", marginBottom: "0.8rem" }}
          containerClassName={["intl-tel-input", "form-control"]}
          inputClassName={`${inputClassName}${meta.error ? " is-danger" : ""}`}
        />
        {asyncWarningMessage.trim().length > 1 && (
          <p className="warning-text">{asyncWarningMessage}</p> // add class for warning
        )}
        {asyncErrorMessage.trim().length > 1 && <p className="error-text">{asyncErrorMessage}</p>}
        {meta.error && meta.touched && <p className="error-text">{meta.error}</p>}
        <Field type="hidden" name={targetName} component={renderHiddenPhoneField} />
        <Field type="hidden" name={`${targetName}_country`} component={renderHiddenPhoneField} />
      </div>
      <style jsx>{styles}</style>
    </>
  );
};

PhoneInput.defaultProps = {
  disabled: false,
  defaultValue: "",
  setCountry: true,
  onBlur: undefined,
  inputClassName: "",
  asyncErrorMessage: "",
  placeholder: undefined,
  defaultCountry: "auto",
  asyncWarningMessage: ""
};

PhoneInput.propTypes = {
  onBlur: PropTypes.func,
  disabled: PropTypes.bool,
  setCountry: PropTypes.bool,
  placeholder: PropTypes.string,
  defaultValue: PropTypes.string,
  id: PropTypes.string.isRequired,
  inputClassName: PropTypes.string,
  defaultCountry: PropTypes.string,
  asyncErrorMessage: PropTypes.string,
  asyncWarningMessage: PropTypes.string,
  formChange: PropTypes.func.isRequired,
  targetName: PropTypes.string.isRequired,
  meta: PropTypes.instanceOf(Object).isRequired,
  input: PropTypes.instanceOf(Object).isRequired
};

export default PhoneInput;
