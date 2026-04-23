import { useRef } from "react";
import PropTypes from "prop-types";
import { Field } from "react-final-form";

import EmailTagInput from "../emailTagInput";
import EmailInboxAssignablesSearch from "../../emailInboxAssignables/emailInboxAssignablesSearch";

const EmailField = ({ auth, form, online, values, validatingEmail, setValidatingEmail }) => {
  const emailInboxAssignablesSearchParams = useRef({
    type: "for_like_email_for_member"
  });

  return (
    <>
      <div className="input-group">
        <label className="input-label">
          <div className="label-text">Source email address</div>
        </label>
        <Field
          searchable
          auth={auth}
          cacheOptions
          name="source"
          online={online}
          placeholder="Select email address"
          component={EmailInboxAssignablesSearch}
          params={emailInboxAssignablesSearchParams.current}
        />
      </div>
      <div className="input-group">
        <label className="input-label" htmlFor="send-test-email">
          <div className="label-text">Destination email address(es)</div>
        </label>
        <EmailTagInput
          name="emails"
          online={online}
          change={form.change}
          value={values.emails}
          validatingEmail={validatingEmail}
          setValidatingEmail={setValidatingEmail}
        />
      </div>
    </>
  );
};

EmailField.propTypes = {
  online: PropTypes.bool.isRequired,
  validatingEmail: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  setValidatingEmail: PropTypes.func.isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default EmailField;
