import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useMemo, useCallback } from "react";

import {
  orgVocab,
  contactObject,
  contactOptions,
  teamMemberObject,
  teamMemberOptions,
  validateVocabulary
} from "../../../lib/resourceUtil/organization";
import SuspenseComponent from "../../../components/suspense";
import TextInput from "../../../components/inputs/textInput";
import { FORM_WITH_DIRTY_VALUES } from "../../../config/form";
import { onOrgUpdated } from "../../../lib/resourceUtil/auth";
import useAppName from "../../../components/hooks/useAppName";
import SelectField from "../../../components/fields/selectField";
import { dispatchOtherReplay, titleize } from "../../../lib/object";
import generalNotification from "../../../lib/notifications/general";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import updateOrganization from "../../../actions/organizations/updateOrganization";
import VocabularySkeleton from "../../../components/skeletons/organization/vocabulary";

const validate = (value) => {
  if (!(value && value.trim())) return "";
  if (validateVocabulary(value)) return titleize(value.replace(/\s+/g, " "));
  return "";
};

const Vocabulary = ({ auth, online, mutate, openToastr, organizationData, updateOrganization }) => {
  const appName = useAppName();

  const getFieldData = useCallback((field, obj) => {
    if (field === "Custom" || !obj[field]) {
      return { option: obj.Custom, custom: field };
    }
    return { option: obj[field] };
  }, []);

  const initialValues = useMemo(() => {
    if (!organizationData) return undefined;

    const vocab = orgVocab(auth);
    const val = {};
    const contactsData = getFieldData(vocab.contacts, contactObject);
    val.contacts = contactsData.option;
    if (contactsData.custom) val.custom_contact_name = contactsData.custom;

    const teamMembersData = getFieldData(vocab.team_members, teamMemberObject);
    val.team_members = teamMembersData.option;
    if (teamMembersData.custom) val.custom_team_member_name = teamMembersData.custom;

    return val;
  }, [auth, getFieldData, organizationData]);

  const afterUpdate = useCallback(
    (res) => {
      mutate(res);
      onOrgUpdated({ organization: res.organization[auth.organization.id] });
      openToastr(
        generalNotification({
          resource: "organizations",
          notificationText: "Vocabulary updated successfully"
        })
      );
    },
    [auth.organization?.id, mutate, openToastr]
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      const vocabulary = {
        contacts: values.contacts.value === "Custom" ? values.custom_contact_name : values.contacts.value,
        team_members:
          values.team_members.value === "Custom" ? values.custom_team_member_name : values.team_members.value
      };

      dispatchOtherReplay(updateOrganization, { data: { vocabulary } });

      return updateOrganization({ data: { vocabulary } }).then(afterUpdate).catch();
    },
    [afterUpdate, online, updateOrganization]
  );

  const renderVocabulary = useCallback(() => {
    return (
      <Form
        onSubmit={onSubmit}
        initialValues={initialValues}
        subscription={FORM_WITH_DIRTY_VALUES}
        render={({ form, dirty, values, submitting, handleSubmit, hasValidationErrors }) => {
          return (
            <form onSubmit={handleSubmit}>
              <div className="input-group">
                <label className="input-label">
                  <span className="label-text">For team members</span>
                </label>
                <SelectField name="team_members" options={teamMemberOptions} />
              </div>
              {values.team_members?.value === "Custom" && (
                <div className="input-group">
                  <label className="input-label">Enter custom name for team members</label>
                  <Field
                    type="text"
                    component={TextInput}
                    className="input-text"
                    name="custom_team_member_name"
                    validate={(value) => (value ? undefined : "Custom name for team members is required")}
                    onChange={(e) => {
                      const value = validate(e.target.value);
                      if (value === undefined) return;
                      form.change("custom_team_member_name", value);
                    }}
                  />
                </div>
              )}
              <div className="input-group">
                <label className="input-label">
                  <span className="label-text">For contacts address</span>
                </label>
                <SelectField name="contacts" options={contactOptions} />
              </div>
              {values.contacts?.value === "Custom" && (
                <div className="input-group">
                  <label className="input-label">Enter custom name for contacts</label>
                  <Field
                    type="text"
                    component={TextInput}
                    className="input-text"
                    name="custom_contact_name"
                    id="vocab-contacts-custom"
                    validate={(value) => (value ? undefined : "This is required")}
                    onChange={(e) => {
                      const value = validate(e.target.value);
                      if (value === undefined) return;

                      form.change("custom_contact_name", value);
                    }}
                  />
                </div>
              )}
              {dirty && (
                <div className="settings-inner-footer">
                  <button
                    type="button"
                    onClick={form.reset}
                    disabled={submitting}
                    className="button is-rounded is-outlined"
                  >
                    Discard changes
                  </button>
                  <button
                    type="submit"
                    disabled={!online || submitting || hasValidationErrors}
                    className={`button is-link is-rounded${submitting ? " is-loading-custom" : ""}`}
                  >
                    {submitting ? "Saving changes" : "Save changes"}
                  </button>
                </div>
              )}
            </form>
          );
        }}
      />
    );
  }, [initialValues, onSubmit, online]);

  return (
    <div className="profile-settings-wrapper">
      <div className="settings-form-container narrow">
        <div className="settings-form-inner">
          <div className="settings-title-container">
            <h3 className="settings-form-title">Manage your organization's vocabulary</h3>
            <p>{`Choose how to represent users or contacts you've added to your ${appName} account`}</p>
          </div>
          <div className="settings-misc-content-container rm-scroll">
            <SuspenseComponent
              hasData
              auth={auth}
              data={organizationData}
              component={renderVocabulary}
              skeleton={VocabularySkeleton}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
Vocabulary.defaultProps = {
  mutate: undefined,
  organizationData: undefined
};

Vocabulary.propTypes = {
  mutate: PropTypes.func,
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  updateOrganization: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  organizationData: PropTypes.instanceOf(Object)
};

export default connect(null, { openToastr, updateOrganization })(Vocabulary);
