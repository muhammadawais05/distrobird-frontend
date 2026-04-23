import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useState, useRef, useEffect } from "react";

import getPath from "../../../../config/url";
import { FORM_SUBSCRIPTION } from "../../../../config/form";
import EmailField from "../../../../components/fields/emailField";
import asyncValidate from "../../../../actions/utilities/asyncValidate";
import subscribeToBlog from "../../../../actions/utilities/subscribeToBlog";

const Component = ({ auth, online, asyncValidate, subscribeToBlog }) => {
  const pageForm = useRef();
  const [isAsyncValidatingEmail, setIsAsyncValidatingEmail] = useState(false);

  useEffect(() => {
    const email = auth?.user?.attributes?.email;
    if (email) pageForm.current.change("email", email);
  }, [auth?.user?.attributes?.email]);

  const setIsAsyncValidatingEmailState = (validating) => {
    if (isAsyncValidatingEmail !== validating) {
      setIsAsyncValidatingEmail(validating);
    }
  };

  const onSubmit = (values) => {
    return subscribeToBlog({ email: values.email })
      .then(() => {
        alert("Thank you");
        pageForm.current.change("email", undefined);
      })
      .catch(() => ({ email: "We're unable to subscribe you." }));
  };

  const onEmailBlur = (e, onAsyncValidation) => {
    const email = e.target.value.trim();

    // Please run async validations only if there is a text input
    if (email.length) {
      if (!online) {
        onAsyncValidation({
          asyncValidating: true,
          asyncErrorMessage: "Can't validate email while offline"
        });
        return;
      }

      onAsyncValidation({ asyncValidating: true });

      asyncValidate(getPath("validateEmail").as, { email }).then((response) => {
        if (response.valid === false) {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Enter a valid email ."
          });
        } else {
          if (response.success) {
            const asyncErrorMessage = response.response.reason?.length
              ? response.response.did_you_mean
                ? `Did you mean ${response.response.did_you_mean}`
                : "Email is invalid"
              : "";
            onAsyncValidation({
              asyncErrorMessage,
              asyncValidating: !!asyncErrorMessage
            });
          } else {
            onAsyncValidation({
              asyncValidating: true,
              asyncErrorMessage: "Sorry, we could not validate email."
            });
          }
        }
      });
    } else {
      onAsyncValidation({ asyncErrorMessage: "", asyncValidating: false });
    }
  };

  return (
    <div className="rounded p-5 bg-lightblue mb-5">
      <div className="row justify-content-between">
        <div className="col-lg-7 col-12 mb-2 mb-md-0">
          <h5 className="font-weight-bold secondfont mb-3 mt-0">
            Join the family
          </h5>
          <p className="small-text">
            Get actionable tips &amp; resources to help you automate customer
            acquisition through outbound sales
          </p>
        </div>

        <div className="col-lg-5 col-md-12">
          <Form
            onSubmit={onSubmit}
            subscription={FORM_SUBSCRIPTION}
            render={({
              form,
              errors,
              submitting,
              handleSubmit,
              hasValidationErrors
            }) => {
              pageForm.current = form;
              return (
                <form className="validate" onSubmit={handleSubmit}>
                  <section className="input-group">
                    <EmailField
                      validateField
                      asyncValidateField
                      change={form.change}
                      onBlur={onEmailBlur}
                      error={errors.email}
                      className="input-text"
                      setIsAsyncValidatingState={setIsAsyncValidatingEmailState}
                    />
                  </section>

                  <button
                    type="submit"
                    className="btn-lrg btn-block btn-success"
                    disabled={
                      isAsyncValidatingEmail ||
                      hasValidationErrors ||
                      submitting ||
                      !online
                    }
                  >
                    Get the resources
                  </button>
                </form>
              );
            }}
          />
        </div>
      </div>
    </div>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  subscribeToBlog: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { subscribeToBlog, asyncValidate })(Component);
