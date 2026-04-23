import PropTypes from "prop-types";
import { Field } from "react-final-form";

import { urlValidator } from "../../../lib/object";
import { countries } from "../../../config/countries";
import NumbersSearch from "../../numbers/numbersSearch";
import TextInput from "../../../components/inputs/textInput";
import SelectField from "../../../components/fields/selectField";
import EmailInboxesSearch from "../../emailInboxes/emailInboxesSearch";
import RenderDropzoneInput from "../../../components/inputs/file/import";

const EmailInboxesParams = { type: "for_like_email" };
const NumbersSearchParams = { type: "for_like_number" };

const acceptedFiles = { "image/*": [] };

const OrgForm = ({
  auth,
  form,
  dirty,
  values,
  online,
  submitting,
  handleSubmit,
  organization,
  removeOrgLogo,
  hasValidationErrors
}) => {
  const { attributes } = organization;

  return (
    <form onSubmit={handleSubmit}>
      <div className="input-group">
        <label className="input-label">
          <span className="label-text">Business name</span>
        </label>
        <Field
          name="name"
          component={TextInput}
          className="input-text"
          validate={(value) => (value ? undefined : "Name is required")}
        />
      </div>
      <div className="input-group">
        <label className="input-label">
          <span className="label-text">Address</span>
        </label>
        <SelectField name="country" options={countries} />
      </div>
      <div className="settings-dual-input-group">
        <div className="input-group">
          <label className="input-label">
            <span className="label-text">City</span>
          </label>
          <Field
            name="city"
            placeholder="City"
            component={TextInput}
            className="input-text"
            validate={(value) => (value ? undefined : "City is required")}
          />
        </div>
        <div className="input-group">
          <label className="input-label">
            <span className="label-text">State</span>
          </label>
          <Field
            name="state"
            component={TextInput}
            className="input-text"
            placeholder="State/Province"
            validate={(value) => (value ? undefined : "State is required")}
          />
        </div>
      </div>
      <div className="input-group">
        <label className="input-label">
          <span className="label-text">Address line</span>
        </label>
        <Field
          name="address"
          placeholder="Address"
          component={TextInput}
          className="input-text"
          validate={(value) => (value ? undefined : "Address is required")}
        />
      </div>
      <div className="input-group">
        <label className="input-label">
          <span className="label-text">Support email</span>
        </label>
        {/* // todo we should swap this to emailInboxAssignables and remove EmailInboxesSearch comp .. talk to Faith about impact on other things */}
        <Field
          clearable
          searchable
          auth={auth}
          cacheOptions
          online={online}
          name="support_email_id"
          params={EmailInboxesParams}
          component={EmailInboxesSearch}
        />
      </div>
      <div className="input-group">
        <label className="input-label">
          <span className="label-text">Support phone number</span>
        </label>
        <Field
          clearable
          searchable
          auth={auth}
          cacheOptions
          online={online}
          component={NumbersSearch}
          params={NumbersSearchParams}
          name="support_phone_number_id"
        />
      </div>
      <div className="input-group">
        <label className="input-label">
          <span className="label-text">Website</span>
        </label>
        <Field
          name="website"
          placeholder="Website"
          component={TextInput}
          className="input-text"
          validate={(value) => {
            if (value) return urlValidator(value) ? undefined : "Invalid website";

            return undefined;
          }}
        />
      </div>
      <div className="input-group">
        <label className="input-label">
          <span className="label-text">Company logo</span>
        </label>
        <Field
          name="logo"
          zoneName="logo"
          maxSize={500000}
          files={values.logo}
          accept={acceptedFiles}
          component={RenderDropzoneInput}
          existingFiles={attributes.logo}
          removeExistingFile={removeOrgLogo}
          onChange={(_previousFiles, newFiles) => {
            form.change("logo", newFiles);
          }}
          getFileTypeError={() => "Please select a valid image"}
        />
      </div>
      <div className="settings-inner-footer sp-btw">
        <button disabled type="button" className="button is-rounded is-outlined is-error">
          Delete Organisation
        </button>
        <div>
          {dirty && (
            <button type="button" onClick={form.reset} disabled={submitting} className="button is-rounded is-outlined">
              Discard changes
            </button>
          )}
          {dirty && (
            <button
              type="submit"
              className={`button is-link is-rounded${submitting ? " is-loading-custom" : ""}`}
              disabled={submitting || !online || hasValidationErrors}
            >
              {submitting ? "Saving changes" : "Save changes"}
            </button>
          )}
        </div>
      </div>
    </form>
  );
};

OrgForm.propTypes = {
  dirty: PropTypes.bool.isRequired,
  online: PropTypes.bool.isRequired,
  submitting: PropTypes.bool.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  removeOrgLogo: PropTypes.func.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  hasValidationErrors: PropTypes.bool.isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  organization: PropTypes.instanceOf(Object).isRequired
};

export default OrgForm;
