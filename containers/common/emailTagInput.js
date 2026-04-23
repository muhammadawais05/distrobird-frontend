import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field } from "react-final-form";
import { useState, useCallback } from "react";

import getPath from "../../config/url";
import loader from "../../components/css/loader";
import { emailValidator } from "../../lib/object";
import TagInput from "../../components/inputs/tagInput";
import { validateOrgEmail } from "../../lib/resourceUtil/auth";
import asyncValidate from "../../actions/utilities/asyncValidate";

const DELIMITERS = [","];

const EmailTagInput = ({
  name,
  value,
  change,
  online,
  className,
  asyncValidate,
  validatingEmail,
  setValidatingEmail
}) => {
  // TODO... showing below field while validating
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [tagInputAttributes, setTagInputAttributes] = useState({});

  const updateReason = useCallback(
    (newReason, newEmail, newValidatingEmail, newTagInputAttributes) => {
      if (newReason !== undefined) setReason(newReason);
      if (newEmail !== undefined) setEmail(newEmail);
      if (newValidatingEmail !== undefined)
        setValidatingEmail(newValidatingEmail);
      if (newTagInputAttributes !== undefined)
        setTagInputAttributes(newTagInputAttributes);
    },
    [setValidatingEmail]
  );

  const onTagAddition = useCallback(
    (tag) => {
      const proceed = emailValidator(tag.name) && !validateOrgEmail(tag.name);

      if (value.some((item) => item.name === tag.name)) {
        updateReason("Email has already been selected");
        return;
      }

      if (!proceed) {
        updateReason("Please enter a valid work email");
        return;
      }

      if (!online) {
        updateReason("Can't validate email when offline");
        return;
      }

      updateReason("", tag.name, true, { disabled: "disabled" });
      asyncValidate(getPath("validateEmail").as, { email: tag.name }).then(
        (response) => {
          if (!(response.success && response.response.reason.length)) {
            change(name, (value || []).concat(tag));
          } else if (response.success && response.response.did_you_mean) {
            updateReason(`Did you mean? ${response.response.did_you_mean}`);
          } else {
            updateReason("Email is invalid");
          }
          updateReason(undefined, "", false, {});
        }
      );
    },
    [asyncValidate, change, name, online, updateReason, value]
  );

  const showSpinner = validatingEmail && !reason.length;

  return (
    <>
      <div className={`${showSpinner ? "has-spinner" : ""}`}>
        <Field
          allowNew
          type="text"
          name={name}
          component={TagInput}
          className={className}
          handleAddition={onTagAddition}
          additionalDelimiters={DELIMITERS}
          inputAttributes={tagInputAttributes}
          placeholder="Separate multiple email addresses with a comma"
        />
        {showSpinner && (
          <div className="lds-ring">
            <div />
            <div />
            <div />
            <div />
          </div>
        )}
        {reason.length > 0 && <p className="error-text">{reason}</p>}
      </div>
      <style jsx>{loader}</style>
    </>
  );
};

EmailTagInput.defaultProps = {
  value: [],
  className: "input-text"
};

EmailTagInput.propTypes = {
  className: PropTypes.string,
  online: PropTypes.bool.isRequired,
  name: PropTypes.string.isRequired,
  change: PropTypes.func.isRequired,
  value: PropTypes.instanceOf(Array),
  asyncValidate: PropTypes.func.isRequired,
  validatingEmail: PropTypes.bool.isRequired,
  setValidatingEmail: PropTypes.func.isRequired
};

export default connect(null, { asyncValidate })(EmailTagInput);
