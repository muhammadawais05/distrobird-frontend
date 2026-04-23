import PropTypes from "prop-types";
import { Form, Field } from "react-final-form";
import { useMemo, useCallback } from "react";

import Password from "./password";
import TwoFactor from "./twoFactor";
import Editor from "../../../components/editor";
import { doNothing } from "../../../lib/object";
import { isFullName } from "../../../lib/resourceUtil/auth";
import TextInput from "../../../components/inputs/textInput";
import { FORM_WITH_DIRTY_VALUES } from "../../../config/form";
import EmailField from "../../../components/fields/emailField";
import TimezoneSelect from "../../../components/fields/timezoneSelect";
import RenderDropzoneInput from "../../../components/inputs/file/import";
import PhoneNumberField from "../../../components/fields/phoneNumberField";
import { EMAIL_SIGNATURE_DIMENSIONS, EMAIL_SIGNATURE_MERGE_VARIABLE_PARAMS } from "../../../lib/resourceUtil/templates";

const acceptedFiles = { "image/*": [] };

const MemberForm = ({
  auth,
  online,
  memberId,
  resetForm,
  memberData,
  resendEmail,
  onEmailBlur,
  isResending,
  updateMember,
  setFinalForm,
  updatePassword,
  getInitialValues,
  updatePermissions,
  removeProfilePicture,
  toggleUpdatePassword,
  setOnAsyncValidation,
  isUpdatingPermissions,
  isAsyncValidatingEmail,
  isSignatureEditorValid,
  setIsSignatureEditorValid,
  setIsAsyncValidatingEmail
}) => {
  const { attributes } = memberData.member[memberId];
  const role = memberData.role[attributes.role_id];
  const providerIsEmail = auth.user.attributes.provider === "email";

  const initialValues = useMemo(() => {
    return getInitialValues({ attributes });
  }, [getInitialValues, attributes]);

  const renderForm = useCallback(
    ({ form, dirty, errors, values, submitting, handleSubmit, hasValidationErrors }) => {
      setFinalForm(form);
      return (
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label className="input-label">
              <span className="label-text">Full name</span>
            </label>
            <Field
              name="name"
              component={TextInput}
              className="input-text"
              validate={(val) => (isFullName(val || "") ? undefined : "First and last names are required")}
            />
          </div>
          <div className="settings-dual-input-group">
            <PhoneNumberField
              requiredField
              setCountry={false}
              name="phone_number"
              change={form.change}
              labelText="Phone Number"
              id="member_phone_number"
              placeholder="Phone Number"
              inputClassName="input-text"
              requiredText="Phone number is required"
            />
            <div className="input-group">
              <label htmlFor="settings-email" className="input-label single-line">
                <span className="label-text">Email Address</span>
                <span>
                  {attributes.unconfirmed_email && (
                    <>
                      {`We've sent a confirmation email to ${attributes.unconfirmed_email}. `}
                      <a onClick={resendEmail} className="form-link addition" className={isResending ? "disabled" : ""}>
                        Resend email
                      </a>
                    </>
                  )}
                </span>
              </label>
              <EmailField
                isOrgEmail
                validateField
                asyncValidateField
                id="email-address"
                placeholder="Email"
                error={errors.email}
                className="input-text"
                onBlur={onEmailBlur}
                disabled={!providerIsEmail}
                setOnAsyncValidation={setOnAsyncValidation}
                change={providerIsEmail ? form.change : doNothing}
                setIsAsyncValidatingState={setIsAsyncValidatingEmail}
              />
            </div>
          </div>
          <div className="input-group">
            <label className="input-label single-line">
              <span className="label-text">Role field</span>
              {!role.attributes.can_edit && !submitting && !isAsyncValidatingEmail && (
                <a className="form-link addition" onClick={updatePermissions}>
                  {isUpdatingPermissions ? "Refreshing..." : "Refresh Permissions"}
                </a>
              )}
            </label>
            <select disabled defaultValue={role.attributes.name} className="select-option role-disabled">
              <option value={role.attributes.name}>{role.attributes.name}</option>
            </select>
          </div>
          <div className="input-group">
            <label className="input-label">
              <span className="label-text">Title</span>
            </label>
            <Field
              name="title"
              component={TextInput}
              className="input-text"
              validate={(value) => (value ? undefined : "Title is required")}
            />
          </div>
          <div className="input-group">
            <TimezoneSelect name="timezone" />
          </div>
          <div className="input-group">
            <label className="input-label">
              <span className="label-text">Email signature</span>
            </label>
            <div className="conversation-content-input">
              <Editor
                auth={auth}
                form={form}
                online={online}
                editorType="calls"
                fieldNamePrefix="email_signature_"
                setIsValid={setIsSignatureEditorValid}
                dimensions={EMAIL_SIGNATURE_DIMENSIONS}
                mergeVariablesParams={EMAIL_SIGNATURE_MERGE_VARIABLE_PARAMS}
              />
            </div>
          </div>
          <div className="input-group">
            <label className="input-label">
              <span className="label-text">Profile picture</span>
            </label>
            <Field
              name="picture"
              maxSize={500000}
              className="file-input"
              files={values.picture}
              accept={acceptedFiles}
              component={RenderDropzoneInput}
              existingFiles={attributes.picture}
              removeExistingFile={removeProfilePicture}
              getFileTypeError={() => {
                return "Please select a valid image";
              }}
              onChange={(_previousFiles, newFiles) => {
                form.change("picture", newFiles);
              }}
            />
          </div>
          <div className="settings-dual-input-group">
            <div className="input-group">
              <button type="button" onClick={toggleUpdatePassword} className="button is-rounded is-outlined">
                Update Password
              </button>
            </div>
            <TwoFactor auth={auth} online={online} phoneNumber={attributes.phone_number} />
          </div>
          {updatePassword && <Password values={values} />}
          {dirty && (
            <div className="settings-inner-footer">
              <button type="button" onClick={resetForm} className="button is-rounded is-outlined">
                Discard changes
              </button>
              <button
                type="submit"
                className="button is-link is-rounded"
                disabled={
                  !online || submitting || hasValidationErrors || isAsyncValidatingEmail || !isSignatureEditorValid
                }
              >
                Save changes
              </button>
            </div>
          )}
        </form>
      );
    },
    [
      auth,
      online,
      resetForm,
      isResending,
      onEmailBlur,
      resendEmail,
      setFinalForm,
      updatePassword,
      providerIsEmail,
      updatePermissions,
      attributes.picture,
      removeProfilePicture,
      setOnAsyncValidation,
      role.attributes.name,
      toggleUpdatePassword,
      isUpdatingPermissions,
      isAsyncValidatingEmail,
      isSignatureEditorValid,
      attributes.phone_number,
      role.attributes.can_edit,
      setIsAsyncValidatingEmail,
      setIsSignatureEditorValid,
      attributes.unconfirmed_email
    ]
  );

  return (
    <Form
      render={renderForm}
      onSubmit={updateMember}
      initialValues={initialValues}
      subscription={FORM_WITH_DIRTY_VALUES}
    />
  );
};

MemberForm.propTypes = {
  online: PropTypes.bool.isRequired,
  resetForm: PropTypes.func.isRequired,
  memberId: PropTypes.string.isRequired,
  isResending: PropTypes.bool.isRequired,
  resendEmail: PropTypes.func.isRequired,
  onEmailBlur: PropTypes.func.isRequired,
  updateMember: PropTypes.func.isRequired,
  setFinalForm: PropTypes.func.isRequired,
  updatePassword: PropTypes.bool.isRequired,
  getInitialValues: PropTypes.func.isRequired,
  updatePermissions: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  removeProfilePicture: PropTypes.func.isRequired,
  toggleUpdatePassword: PropTypes.func.isRequired,
  setOnAsyncValidation: PropTypes.func.isRequired,
  isUpdatingPermissions: PropTypes.bool.isRequired,
  isAsyncValidatingEmail: PropTypes.bool.isRequired,
  isSignatureEditorValid: PropTypes.bool.isRequired,
  memberData: PropTypes.instanceOf(Object).isRequired,
  setIsAsyncValidatingEmail: PropTypes.func.isRequired,
  setIsSignatureEditorValid: PropTypes.func.isRequired
};

export default MemberForm;
