import PropTypes from "prop-types";
import { useState, useCallback } from "react";

import SignInForm from "./signInForm";
import TwoFactorForm from "../twoFactor";

const Forms = ({
  online,
  params,
  formType,
  provider,
  afterSignIn,
  setFormType,
  defaultValue,
  setOnboardingImage,
  validateSignInEmail,
  setOnboardingImgClassname
}) => {
  const [tfaParams, setTfaParams] = useState({ ...params }); // todo careful with exposing password

  const onSignedIn = useCallback((response) => afterSignIn?.(response), [afterSignIn]);

  return (
    <>
      {formType === "signIn" ? (
        <SignInForm
          online={online}
          params={params}
          provider={provider}
          onSignedIn={onSignedIn}
          setFormType={setFormType}
          setTfaParams={setTfaParams}
          defaultValue={defaultValue}
          setOnboardingImage={setOnboardingImage}
          validateSignInEmail={validateSignInEmail}
          setOnboardingImgClassname={setOnboardingImgClassname}
        />
      ) : (
        <TwoFactorForm
          online={online}
          params={tfaParams}
          onSignedIn={onSignedIn}
          setOnboardingImage={setOnboardingImage}
          setOnboardingImgClassname={setOnboardingImgClassname}
        />
      )}
    </>
  );
};

Forms.defaultProps = {
  params: {},
  provider: "all",
  defaultValue: "",
  afterSignIn: undefined,
  setOnboardingImage: undefined,
  validateSignInEmail: undefined,
  setOnboardingImgClassname: undefined
};

Forms.propTypes = {
  provider: PropTypes.string,
  afterSignIn: PropTypes.func,
  defaultValue: PropTypes.string,
  online: PropTypes.bool.isRequired,
  setOnboardingImage: PropTypes.func,
  validateSignInEmail: PropTypes.func,
  params: PropTypes.instanceOf(Object),
  formType: PropTypes.string.isRequired,
  setFormType: PropTypes.func.isRequired,
  setOnboardingImgClassname: PropTypes.func
};

export default Forms;
