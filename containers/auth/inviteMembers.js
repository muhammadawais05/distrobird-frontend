import Router from "next/router";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form, Field } from "react-final-form";
import { useState, useCallback, useMemo } from "react";

import getPath from "../../config/url";
import EmailTagInput from "../common/emailTagInput";
import { FORM_WITH_VALUES } from "../../config/form";
import { useWithSWR } from "../../components/swr/withSWR";
import useAppName from "../../components/hooks/useAppName";
import { landingPagePath } from "../../lib/authOperations";
import RadioInput from "../../components/inputs/radioInput";
import updateMember from "../../actions/members/updateMember";
import inviteTeamMembers from "../../actions/auth/inviteTeamMembers";
import OnboardingWrapper from "../../components/auth/onboardingWrapper";
import getMemberEmailInbox from "../../actions/members/getMemberEmailInbox";
import updateOrganization from "../../actions/organizations/updateOrganization";
import onboardingInvitesImage from "../../public/images/onboarding-invites.png";
import getDefaultSharedInboxTeam from "../../actions/teams/getDefaultSharedInboxTeam";

const InviteMembers = ({
  auth,
  online,
  logoUrl,
  updateMember,
  organizationStat,
  inviteTeamMembers,
  updateOrganization,
  getMemberEmailInbox,
  getDefaultSharedInboxTeam
}) => {
  const appName = useAppName();

  const [submitting, setSubmitting] = useState(false);
  const [validatingEmail, setValidatingEmail] = useState(false);

  const validate = useCallback((values) => {
    const errors = {};

    if (values.auto_invite_team_members === "no" && !values.new_team_member_emails?.length) {
      errors.new_team_member_emails = "No invitees added";
    }

    return errors;
  }, []);

  const baseUrl = useMemo(() => {
    return auth.organization?.id
      ? getPath("defaultSharedInboxTeamPath", {
          organization_id: auth.organization.id
        }).route
      : "";
  }, [auth.organization?.id]);

  const memberEmailInboxUrl = useMemo(() => {
    return auth.organization?.id
      ? getPath("memberEmailInboxPath", {
          member_id: auth.member.id,
          organization_id: auth.organization.id
        }).as
      : "";
  }, [auth.organization?.id]);

  const { data: defaultSharedInboxTeam } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetcher: getDefaultSharedInboxTeam
  });

  const { data: emailInbox } = useWithSWR({
    auth,
    online,
    baseUrl: memberEmailInboxUrl,
    fetcher: getMemberEmailInbox
  });

  const formInitialValues = useMemo(() => {
    if (emailInbox) {
      if (auth.user.attributes.email === Object.values(emailInbox.email_inbox || {})[0].attributes.source)
        return { auto_invite_team_members: "yes" };
    }
    return { auto_invite_team_members: "no" };
  }, [emailInbox]);

  const inviteOptions = useMemo(() => {
    const options = [
      {
        value: "no",
        title: "Send manual invites",
        info: "Enter the email address of your teammates manually"
      }
    ];

    if (emailInbox && auth.user) {
      if (auth.user.attributes.email === Object.values(emailInbox.email_inbox || {})[0].attributes.source)
        options.splice(0, 0, {
          value: "yes",
          title: "Help me invite my teamates",
          info: "We’ll automatically invite contacts that share the same @company.com email address"
        });
    }

    return options;
  }, [emailInbox, auth.user]);

  const pushToInbox = useCallback(() => {
    const params = { organization_id: auth.organization.attributes.slug };
    const pathName = landingPagePath(auth.organization, organizationStat);
    Router.push(getPath(pathName, params).as);
  }, [auth.organization, organizationStat]);

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      setSubmitting(true);
      const data = { type: "for_onboarding_invite" };
      const autoInviteTeamMembers = values.auto_invite_team_members === "yes";

      if (autoInviteTeamMembers) {
        data.auto_invite_team_members = autoInviteTeamMembers;
        return updateOrganization(data)
          .then(pushToInbox)
          .catch((error) => {
            setSubmitting(false);
            return Promise.resolve(error);
          });
      }

      data.emails = (values?.new_team_member_emails || []).map((email) => email.name);

      if (defaultSharedInboxTeam.length) data.team_ids = [defaultSharedInboxTeam[0].attributes.id];

      return inviteTeamMembers(data)
        .then(pushToInbox)
        .catch((error) => {
          setSubmitting(false);
          return Promise.resolve(error);
        });
    },
    [online, pushToInbox, inviteTeamMembers, updateOrganization, defaultSharedInboxTeam]
  );

  const skip = useCallback(() => {
    if (!online) return undefined;

    setSubmitting(true);
    const data = { type: "for_onboarding_invite" };

    return updateMember(auth.member.id, data)
      .then(() => pushToInbox())
      .catch((error) => {
        setSubmitting(false);
        return Promise.resolve(error);
      });
  }, [auth.member?.id, online, pushToInbox, updateMember]);

  return (
    <OnboardingWrapper
      logoUrl={logoUrl}
      onboardingImgAlt=""
      onboardingImage={onboardingInvitesImage}
      onboardingImgClassname="onboarding-main-illustration step-two"
      renderWelcome={() => (
        <>
          <h1 className="onboarding-main-title">Time to bring in the team</h1>
          <p className="onboarding-main-sub-title">
            Your {`${appName}`} workspace is ready. Invite teammates to start collaborating on multi-channel sales and
            support conversations.
          </p>
        </>
      )}
    >
      <div className="onboarding-content-wrapper">
        <a onClick={skip} className="is-link onboarding-skip">
          Skip
        </a>

        <div className="onboarding-content-form-card">
          <h3 className="no-sub">Invite teammates</h3>
          <Form
            onSubmit={onSubmit}
            validate={validate}
            subscription={FORM_WITH_VALUES}
            initialValues={formInitialValues}
            render={({ values, handleSubmit, form: { change }, hasValidationErrors }) => (
              <form onSubmit={handleSubmit}>
                {inviteOptions.map((option) => {
                  return (
                    <div key={option.value} className="onbaording-option-tab">
                      <div
                        className={`${
                          values.auto_invite_team_members === option.value ? "active" : ""
                        } onbaording-invite-option`}
                      >
                        <Field
                          type="radio"
                          value={option.value}
                          component={RadioInput}
                          name="auto_invite_team_members"
                          className="onboarding-custom-radio-input"
                          renderLabel={(onLabelClick) => (
                            <label htmlFor="auto-invite" onClick={onLabelClick} className="onboarding-radio-content">
                              <div>
                                <h5>{option.title}</h5>
                                <span>{option.info}</span>
                              </div>
                            </label>
                          )}
                        />
                      </div>
                    </div>
                  );
                })}

                {values.auto_invite_team_members === "no" && (
                  <div className="onboarding-dynamic-input-container">
                    <EmailTagInput
                      online={online}
                      change={change}
                      name="new_team_member_emails"
                      validatingEmail={validatingEmail}
                      className="onboarding-dynamic-input"
                      value={values.new_team_member_emails}
                      setValidatingEmail={setValidatingEmail}
                    />
                  </div>
                )}
                {defaultSharedInboxTeam?.[0]?.attributes?.name && (
                  <div className="onboarding-input-group">
                    <span className="onboarding-input-info">
                      Invited teammates will be added to team: <b>{defaultSharedInboxTeam[0].attributes.name}</b>
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={!online || submitting || validatingEmail || hasValidationErrors}
                  className={`button is-black is-rounded is-full${submitting ? " is-loading-custom" : ""}`}
                >
                  Invite Teammates
                </button>
              </form>
            )}
          />

          <div className="onboarding-progress-bar">
            <span className="done" />
            <span className="done" />
            <span className="done" />
            <span className="in-progress" />
          </div>
        </div>
      </div>
    </OnboardingWrapper>
  );
};

InviteMembers.propTypes = {
  online: PropTypes.bool.isRequired,
  logoUrl: PropTypes.string.isRequired,
  updateMember: PropTypes.func.isRequired,
  inviteTeamMembers: PropTypes.func.isRequired,
  updateOrganization: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getDefaultSharedInboxTeam: PropTypes.func.isRequired,
  organizationStat: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  updateMember,
  inviteTeamMembers,
  updateOrganization,
  getMemberEmailInbox,
  getDefaultSharedInboxTeam
})(InviteMembers);
