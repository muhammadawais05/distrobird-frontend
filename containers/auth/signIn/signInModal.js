import { mutate } from "swr";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useState, useCallback } from "react";

import SignInForm from "./forms";
import { clearReplay } from "../../../reducers/replay/replayReducer";

import onboardingStyles from "../../../components/css/onboarding";

const SignInModal = ({ user, replay, online, clearReplay, organization }) => {
  // we need to set the params to be used to sign back in within the modal
  const params = useRef({
    type: "for_skip_sign_up", // applies to social sign in only
    organization_slug: organization.attributes.slug // we need to preset the organization to sign user into if any
  });

  const [formType, setFormType] = useState("signIn");

  // validate that user is signing in or signing up with email from invite
  const validateSignInEmail = useCallback(
    (formEmail) => {
      if (user.attributes.email === formEmail) return true;

      alert(`Please sign in with email ${user.attributes.email}`);
      return undefined;
    },
    [user.attributes.email]
  );

  const afterSignIn = useCallback(() => {
    const { replayFunction, params: replayParams } = replay.other;
    if (replayFunction) replayParams ? replayFunction(replayParams) : replayFunction();
    Object.keys(replay.get).forEach((swrKey) => mutate(swrKey));
    clearReplay();
  }, [clearReplay, replay.get, replay.other]);

  return (
    <>
      <style jsx>{onboardingStyles}</style>
      <section className="onboarding-main-wrapper">
        <section className="onboarding-form-wrapper form-body new">
          <SignInForm
            online={online}
            formType={formType}
            params={params.current}
            afterSignIn={afterSignIn}
            setFormType={setFormType}
            provider={user.attributes.provider}
            defaultValue={user.attributes.email}
            validateSignInEmail={validateSignInEmail}
          />
        </section>
      </section>
    </>
  );
};

SignInModal.propTypes = {
  online: PropTypes.bool.isRequired,
  clearReplay: PropTypes.func.isRequired,
  user: PropTypes.instanceOf(Object).isRequired,
  replay: PropTypes.instanceOf(Object).isRequired,
  organization: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ replay, auth: { user, organization } }) => ({
  user,
  replay,
  organization
});

const mapDispatchToProps = (dispatch) => ({
  clearReplay: () => dispatch(clearReplay())
});

export default connect(mapStateToProps, mapDispatchToProps)(SignInModal);
