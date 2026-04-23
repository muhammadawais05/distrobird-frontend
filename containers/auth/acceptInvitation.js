import Link from "next/link";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRouter } from "next/router";
import { useEffect, useState, useRef, useCallback } from "react";

import getPath from "../../config/url";
import SignInForm from "./signIn/forms";
import SignUpForm from "./signUp/signUpForm";
import { stringToNames } from "../../lib/object";
import useAppName from "../../components/hooks/useAppName";
import EmailField from "../../components/fields/emailField";
import useIsClient from "../../components/hooks/useIsClient";
import ClearbitForm from "../../components/auth/clearbitForm";
import acceptInvitation from "../../actions/auth/acceptInvitation";
import { FORM_WITH_VALUES, ORG_TEAM_SIZE } from "../../config/form";
import getUserInvitation from "../../actions/users/getUserInvitation";
import OnboardingWrapper from "../../components/auth/onboardingWrapper";
import signupIllustrationImage from "../../public/images/signup-illustration.png";

const termsPath = getPath("termsPath").href;

const AcceptInvitation = ({ online, logoUrl, acceptInvitation, getUserInvitation }) => {
  const appName = useAppName();

  const isClient = useIsClient();

  const router = useRouter();
  const finalForm = useRef();

  const type = "for_user_invitation";

  // Saving to sessionStorage Storage because of Social Sign Ups that redirect
  let invitationId = router.query.invitation_id?.trim();

  if (isClient && invitationId) sessionStorage.setItem("InvitationId", invitationId);
  // This is used mainly on redirect since there won't be a query parameter but a sessionStorage token
  invitationId = isClient ? sessionStorage.getItem("InvitationId") : undefined;

  // Form controls
  const [showForm, setShowForm] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [showSignUpForm, setShowSignUpForm] = useState(false);
  const [showSignInForm, setShowSignInForm] = useState(false);
  const [showClearbitForm, setShowClearbitForm] = useState(false);

  // Member data
  const [email, setEmail] = useState("");
  const [hasName, setHasName] = useState(false);

  // Org data
  const [suffix, setSuffix] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [organizationId, setOrganizationId] = useState();
  const [fetchedUserInvitation, setFetchedUserInvitation] = useState(false);

  const [signInFormType, setSignInFormType] = useState("signIn");

  const setNames = (user) => {
    if (user?.attributes?.name) {
      const names = stringToNames(user.attributes.name);
      if (names.lastName && names.firstName) finalForm.current.change("full_name", user.attributes.name);
      setHasName(!!(names.lastName && names.firstName));
    }
  };

  const afterAuth = useCallback(({ user }) => {
    setShowSignInForm(false);
    setShowSignUpForm(false);
    setShowClearbitForm(true);
    setNames(user);
  }, []);

  // validate that user is signing in or signing up with email from invite
  const validateSignInEmail = useCallback(
    (formEmail) => {
      if (email === formEmail) return true;

      alert("Please sign up with invited email");
      return undefined;
    },
    [email]
  );

  useEffect(() => {
    // wait for router.query to have invitation id which is set above
    if (!invitationId || !online || fetchedUserInvitation) return;

    getUserInvitation({ type, invitation_id: invitationId })
      .then((response) => {
        // TODO handle if token is invalid or no organization with maybe a 422

        setShowForm(true);
        const invitation = Object.values(response.invitation)[0];
        const organization = Object.values(response.organization)[0];
        const invitee = response.user ? Object.values(response.user)[0] : null;

        setNames(invitee);
        setOrganizationId(organization.id);

        let val = organization.attributes.name;
        finalForm.current.change("name", val);

        setCompanyName(val);
        val = val.charAt(val.length - 1);
        setSuffix(val === "s" || val === "S" ? "" : "s");

        const organizationSize = organization.attributes.org_size;
        if (organizationSize) {
          finalForm.current.change("org_size", {
            label: organizationSize,
            value: organizationSize
          });
        } else {
          finalForm.current.change("org_size", ORG_TEAM_SIZE[0]);
        }

        setEmail(invitation.attributes.email);

        if (response.meta.is_signed_in) setShowClearbitForm(true);
        else if (invitee) setShowSignInForm(true);
        else setShowSignUpForm(true);
        setFetchedUserInvitation(true);
      })
      .catch((error) => {
        setShowMessage(true);
        console.log(error);
      });
  }, [getUserInvitation, invitationId, online, fetchedUserInvitation]);

  // invitation id must be present
  const hasInvitationId = () => {
    if (invitationId) return true;

    router.push(getPath("signUpPath").as);
    return false;
  };

  const onAcceptInvitation = (values) => {
    if (!hasInvitationId() || !online) return undefined;

    const data = { type, organizationId };
    data.title = values.title;
    data.name = values.full_name;
    data.invitation_id = invitationId;
    data.phone_number = values.phone_number;
    sessionStorage.removeItem("InvitationId");
    data.utc_offset = -(new Date().getTimezoneOffset() / 60);

    return acceptInvitation(data)
      .then(() => {
        router.push(getPath("connectEmailPath").as);
      })
      .catch((error) => Promise.resolve(error));
  };

  const renderClearbitForm = ({ form, values, submitting, hasValidationErrors }) => {
    return (
      <>
        <div className="onboarding-input-group">
          <EmailField
            disabled
            isOrgEmail
            change={form.change}
            defaultValue={email}
            className="onboarding-form-control"
          />
        </div>
        <ClearbitForm
          disableCompany
          disableOrgSize
          values={values}
          change={form.change}
          disableName={hasName}
          createOrganizationType="inviteeRegistration"
        />

        <div className="onboarding-submit-container">
          <button type="submit" className="button is-dark" disabled={hasValidationErrors || submitting || !online}>
            Join Workspace
          </button>
        </div>

        <p className="onboarding-foot-text">
          By signing up, I agree to{" "}
          <Link passHref href={termsPath}>
            <a href={termsPath}>{`${appName}`} Terms</a>
          </Link>
        </p>
      </>
    );
  };

  return (
    <OnboardingWrapper
      logoUrl={logoUrl}
      onboardingImgAlt=""
      onboardingImage={signupIllustrationImage}
      onboardingImgClassname="onboarding-main-illustration step-two"
      renderWelcome={() => (
        <>
          <h1 className="onboarding-main-title">
            {companyName.length ? `You're joining ${companyName}'${suffix} Workspace...` : ""}
          </h1>
          <p className="onboarding-main-sub-title">
            Please complete the following steps to start collaborating on emails and outbound campaigns
          </p>
        </>
      )}
    >
      <Form
        onSubmit={onAcceptInvitation}
        subscription={FORM_WITH_VALUES}
        render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
          finalForm.current = form;

          return showForm ? (
            <>
              {showClearbitForm && (
                <div className="onboarding-content-wrapper">
                  <div className="onboarding-content-form-card">
                    <h3 className="no-sub">Let's get you setup</h3>
                    <form onSubmit={handleSubmit}>
                      {renderClearbitForm({
                        form,
                        values,
                        submitting,
                        hasValidationErrors
                      })}
                    </form>
                  </div>
                </div>
              )}

              {showSignInForm && (
                <SignInForm
                  online={online}
                  defaultValue={email}
                  afterSignIn={afterAuth}
                  formType={signInFormType}
                  setFormType={setSignInFormType}
                  validateSignInEmail={validateSignInEmail}
                />
              )}

              {showSignUpForm && (
                <SignUpForm
                  online={online}
                  defaultValue={email}
                  afterSignUp={afterAuth}
                  validateSignInEmail={validateSignInEmail}
                />
              )}
            </>
          ) : showMessage ? (
            "Some text about how you cannot accept this invitation anymore"
          ) : null;
        }}
      />
    </OnboardingWrapper>
  );
};

AcceptInvitation.propTypes = {
  online: PropTypes.bool.isRequired,
  logoUrl: PropTypes.string.isRequired,
  acceptInvitation: PropTypes.func.isRequired,
  getUserInvitation: PropTypes.func.isRequired
};

export default connect(null, { acceptInvitation, getUserInvitation })(AcceptInvitation);
