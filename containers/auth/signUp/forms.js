import PropTypes from "prop-types";
import { useState } from "react";

import SignUpForm from "./signUpForm";
import TwoFactorForm from "../twoFactor";
import { doNothing } from "../../../lib/object";

const Forms = ({ online, setOnboardingImage, setOnboardingImgClassname }) => {
  const [tfaParams, setTfaParams] = useState({}); // todo careful with exposing password
  const [formType, setFormType] = useState("signUp");

  return (
    <>
      {formType === "signUp" ? (
        <SignUpForm online={online} setFormType={setFormType} setTfaParams={setTfaParams} />
      ) : (
        <TwoFactorForm
          online={online}
          params={tfaParams}
          onSignedIn={doNothing}
          setOnboardingImage={setOnboardingImage}
          setOnboardingImgClassname={setOnboardingImgClassname}
        />
      )}
    </>
  );
};

Forms.propTypes = {
  online: PropTypes.bool.isRequired,
  setOnboardingImage: PropTypes.func.isRequired,
  setOnboardingImgClassname: PropTypes.func.isRequired
};

export default Forms;
