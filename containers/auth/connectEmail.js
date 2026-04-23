import PropTypes from "prop-types";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { Form, Field } from "react-final-form";
import { useEffect, useState, useCallback } from "react";

import getPath from "../../config/url";
import TeamsSearch from "../teams/teamsSearch";
import { createTeam } from "../../actions/teams";
import { FORM_SUBSCRIPTION } from "../../config/form";
import SuspenseComponent from "../../components/suspense";
import useAppName from "../../components/hooks/useAppName";
import EmailField from "../../components/fields/emailField";
import { onMemberUpdated } from "../../lib/resourceUtil/auth";
import asyncValidate from "../../actions/utilities/asyncValidate";
import addMemberInbox from "../../actions/members/addMemberInbox";
import { redirectToNylas } from "../../lib/resourceUtil/emailInboxes";
import nylasConnectEmail from "../../actions/members/nylasConnectEmail";
import OnboardingWrapper from "../../components/auth/onboardingWrapper";
import getUserEmailInboxes from "../../actions/users/getUserEmailInboxes";
import SelectInput from "../../components/inputs/selectInput/selectInput";
import ConnectEmailSkeleton from "../../components/skeletons/auth/connectEmail";
import onboardingstepThreeImage from "../../public/images/onboarding-step-three.png";
import OnboardingWrapperSkeleton from "../../components/skeletons/auth/onboardingWrapper";
import onboardingLoadingInboxImage from "../../public/images/onboarding-loading-inbox.svg";

const TEAM_SEARCH_PARAMS = { type: "for_like_name" };

const Component = ({ auth, online, logoUrl }) => {
  const appName = useAppName();
  const dispatch = useDispatch();

  const { user, member, organization } = auth;
  const companyName = organization?.attributes?.name || "";

  let suffix = companyName[companyName.length - 1];
  suffix = suffix === "s" || suffix === "S" ? "" : "s";

  let connectInboxType;
  if (member.attributes.status === "invited") {
    connectInboxType = "inviteeInbox";
  } else if (member.attributes.status === "created_org") {
    connectInboxType = user.attributes.members_count > 1 ? "existingUserInbox" : "newUserInbox";
  }

  const router = useRouter();
  const nylasCode = router.query.code;

  const [connectType] = useState(connectInboxType);
  const [redirecting, setRedirecting] = useState(false);

  const [emailInboxes, setEmailInboxes] = useState([]);
  const [fetchedEmailInboxes, setFetchedEmailInboxes] = useState(false);
  const [isAsyncValidatingEmail, setIsAsyncValidatingEmail] = useState(false);

  let onboardingHeader = "Connect your inbox";
  let onboardingFormHeader = "Connect a shared inbox";
  let onboardingImage = onboardingstepThreeImage;
  let onboardingInfo = `We'll sync with your existing inbox so you can send, receive and collaborate on all your messages in ${appName}.`;
  let onboardingImgClassname = "onboarding-main-illustration step-two";

  if (connectType === "inviteeInbox") {
    onboardingFormHeader = "Select your email provider";
    onboardingImage = onboardingstepThreeImage;
    onboardingHeader = `You're joining ${companyName}'${suffix} Workspace`;
  } else if (connectType === "existingUserInbox") {
    onboardingImage = onboardingstepThreeImage;
    onboardingFormHeader = ["Sync current inbox or", <br />, "add a new inbox"];
    onboardingImgClassname = "onboarding-main-illustration workspace-3";
  }

  useEffect(() => {
    if (!nylasCode && connectType !== "newUserInbox" && online && !fetchedEmailInboxes) {
      dispatch(getUserEmailInboxes({ type: "for_user" }, false))
        .then((response) => {
          const inboxes = response.data.map((inbox) => ({
            value: inbox.id,
            label: inbox.attributes.source
          }));
          setEmailInboxes(inboxes);
          setFetchedEmailInboxes(true);
        })
        .catch();
    }
  }, [online, nylasCode, connectType, fetchedEmailInboxes, dispatch]);

  // NOTE: https://localhost:3000/auth/connect-email?code=abcdeftyyysysysyysyuayusay&state=123
  // NOTE: code, state & reason query params are reserved for nylas redirect

  useEffect(() => {
    if (router.query.reason) {
      // TODO: swap this out
      alert(router.query.reason);
    } else if (nylasCode) {
      const params = router.query.state.split("--");
      if (!online || auth.user.id.toString() !== params[0]) return;

      const data = { nylas_code: nylasCode };
      if (params.length === 2) data.team_id = params[1];

      dispatch(nylasConnectEmail(data))
        .then((response) => onMemberUpdated(response))
        .catch((error) => error);
    }
  }, [online, nylasCode, router.query, auth.user.id, dispatch]);

  const handleTeamChange = (value, actionMeta, change) => {
    if (actionMeta.action === "select-option" || actionMeta.action === "remove-value") change("team", value);
    else if (actionMeta.action === "create-option") {
      if (!online) return;

      dispatch(createTeam({ name: value.label })).then((response) => {
        const obj = Object.values(response.team)[0];
        change("team", { label: obj.attributes.name, value: obj.id });
      });
    } else if (actionMeta.action === "clear") change("team", null);
  };

  const onConnectExistingEmail = useCallback(
    (values) => {
      return dispatch(addMemberInbox({ email_inbox_id: values.email_inbox_id.value }))
        .then((response) => {
          onMemberUpdated(response);
        })
        .catch();
    },
    [dispatch]
  );

  const onConnectEmail = useCallback(
    (values) => {
      setRedirecting(true);
      const teamId = values.team ? `--${values.team.value}` : "";
      const stateStr = `${user.id}${teamId}`;
      redirectToNylas(stateStr, values.email);
    },
    [user.id]
  );

  const setIsAsyncValidatingEmailState = useCallback(
    (validating) => {
      if (isAsyncValidatingEmail !== validating) {
        setIsAsyncValidatingEmail(validating);
      }
    },
    [isAsyncValidatingEmail]
  );

  const onEmailBlur = useCallback(
    (e, onAsyncValidation) => {
      const email = e.target.value.trim();

      if (email.length) {
        if (!online) {
          onAsyncValidation({ asyncValidating: true, asyncErrorMessage: "Can't validate email when offline" });
          return;
        }
        onAsyncValidation({ asyncValidating: true });

        const url = getPath("validateOrgEmail", { organization_id: auth.organization.id }).as;

        dispatch(asyncValidate(url, { email })).then((response) => {
          if (response.valid === false) {
            onAsyncValidation({ asyncValidating: true, asyncErrorMessage: "Email already attached." });
          } else if (response.success) {
            let asyncErrorMessage = "";
            if (response.response.reason?.length) {
              if (response.response.did_you_mean) {
                asyncErrorMessage = `Did you mean ${response.response.did_you_mean}`;
              } else {
                asyncErrorMessage = "Email is invalid";
              }
            }
            onAsyncValidation({ asyncErrorMessage, asyncValidating: !!asyncErrorMessage });
          } else {
            onAsyncValidation({ asyncValidating: true, asyncErrorMessage: "Sorry, we could not validate email." });
          }
        });
      } else {
        onAsyncValidation({ asyncErrorMessage: "", asyncValidating: false });
      }
    },
    [dispatch, auth.organization.id, online]
  );

  return (
    <OnboardingWrapper
      logoUrl={logoUrl}
      onboardingImgAlt=""
      onboardingImgClassname={onboardingImgClassname}
      renderWelcome={() => (
        <>
          <h5 className="onboarding-main-title">{onboardingHeader}</h5>
          <p className="onboarding-main-sub-title">{onboardingInfo}</p>
        </>
      )}
      onboardingImage={nylasCode ? onboardingLoadingInboxImage : onboardingImage}
    >
      <div className="onboarding-content-wrapper">
        <div className="onboarding-content-form-card">
          <h3 className="no-sub">{onboardingFormHeader}</h3>
          <p className="onboarding-content-form-sub">Connect a personal or shared inbox to start collaborating</p>
          {nylasCode ? (
            <p className="onboarding-info">
              We're importing your email conversations and contacts. This may take a few minutes.
            </p>
          ) : (
            <>
              {connectType !== "newUserInbox" && emailInboxes.length > 0 && (
                <Form
                  subscription={FORM_SUBSCRIPTION}
                  onSubmit={onConnectExistingEmail}
                  render={({ handleSubmit, hasValidationErrors, submitting }) => (
                    <form onSubmit={handleSubmit}>
                      <div className="onboarding-input-group">
                        <label htmlFor="work-email">Work email</label>
                        <Field
                          clearable
                          type="text"
                          id="current-inbox"
                          name="email_inbox_id"
                          options={emailInboxes}
                          component={SelectInput}
                          placeholder="Current inboxes"
                          validate={(val) => (val?.label ? undefined : "Required")}
                        />
                      </div>
                      <div className="onboarding-submit-container">
                        <button
                          type="submit"
                          disabled={submitting || hasValidationErrors}
                          className={`button is-dark${redirecting || submitting ? " is-loading-custom" : ""}`}
                        >
                          Connect Inbox
                        </button>
                      </div>
                      <div className="onboarding-form-divider">
                        <span>or</span>
                      </div>
                    </form>
                  )}
                />
              )}
              <Form
                onSubmit={onConnectEmail}
                subscription={FORM_SUBSCRIPTION}
                render={({ handleSubmit, form: { change }, hasValidationErrors }) => (
                  <form onSubmit={handleSubmit}>
                    <div className="onboarding-input-group">
                      <label htmlFor="work-email">Work email</label>
                      <EmailField
                        isOrgEmail
                        validateField
                        change={change}
                        asyncValidateField
                        onBlur={onEmailBlur}
                        className="onboarding-form-control"
                        defaultValue={user.attributes.email}
                        placeholder="Work email ex:you@company.com"
                        setIsAsyncValidatingState={setIsAsyncValidatingEmailState}
                      />
                    </div>
                    {member.attributes.status === "invited" ? (
                      ""
                    ) : (
                      <div className="onboarding-input-group">
                        <label htmlFor="assign">Assign inbox to a team (optional)</label>
                        <Field
                          usePortal
                          clearable
                          creatable
                          searchable
                          name="team"
                          auth={auth}
                          cacheOptions
                          online={online}
                          component={TeamsSearch}
                          params={TEAM_SEARCH_PARAMS}
                          placeholder="Assign inbox to a team (optional)"
                          onChange={(value, actionMeta) => handleTeamChange(value, actionMeta, change)}
                        />
                      </div>
                    )}
                    <div className="onboarding-submit-container">
                      <button
                        type="submit"
                        disabled={redirecting || hasValidationErrors || !online || isAsyncValidatingEmail}
                        className={`button is-dark is-rounded is-fullwidth${redirecting ? " is-loading-custom" : ""}`}
                      >
                        Connect Inbox
                      </button>
                    </div>
                  </form>
                )}
              />
            </>
          )}

          {connectType !== "existingUserInbox" && (
            <div className="onboarding-progress-bar">
              <span className="done" />
              <span className="done" />
              <span className="in-progress" />
              <span />
            </div>
          )}
        </div>
      </div>
    </OnboardingWrapper>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  logoUrl: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

const ConnectEmail = ({ auth, online, logoUrl }) => {
  const renderConnectEmail = useCallback(() => {
    return <Component auth={auth} online={online} logoUrl={logoUrl} />;
  }, [auth, online, logoUrl]);

  const renderSkeleton = useCallback(() => {
    return (
      <OnboardingWrapperSkeleton>
        <ConnectEmailSkeleton />
      </OnboardingWrapperSkeleton>
    );
  }, []);

  return <SuspenseComponent auth={auth} skeleton={renderSkeleton} component={renderConnectEmail} />;
};

ConnectEmail.propTypes = {
  online: PropTypes.bool.isRequired,
  logoUrl: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default ConnectEmail;
