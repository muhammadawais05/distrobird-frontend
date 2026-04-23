import { useRef, useMemo, useState, useEffect, useCallback } from "react";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { serialize as objectToFormData } from "object-to-formdata";

import {
  doNothing,
  normalizeData,
  parse422Errors,
  dispatchOtherReplay,
  stringifyUrlAndParams
} from "../../../lib/object";
import MemberForm from "./form";
import getPath from "../../../config/url";
import { timeZonesObject } from "../../../config/timeZones";
import SuspenseComponent from "../../../components/suspense";
import showMember from "../../../actions/members/showMember";
import { useWithSWR } from "../../../components/swr/withSWR";
import confirmEmail from "../../../actions/auth/confirmEmail";
import { DISABLE_ALL_REVALIDATION } from "../../../config/swr";
import updateMember from "../../../actions/members/updateMember";
import memberInfo from "../../../components/skeletons/members/info";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import generalNotification from "../../../lib/notifications/general";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import destroyProfilePicture from "../../../actions/members/destroyProfilePicture";
import { onMemberUpdated, removeUserProfilePicture } from "../../../lib/resourceUtil/auth";

const MemberInfoTab = ({
  auth,
  online,
  memberId,
  openToastr,
  showMember,
  confirmEmail,
  updateMember,
  asyncValidate,
  destroyProfilePicture
}) => {
  const mutate = useRef();
  const finalForm = useRef();
  const mutateResource = useRef();
  const onAsyncValidation = useRef();
  const [isResending, setIsResending] = useState(false);
  const [updatePassword, setUpdatePassword] = useState(false);
  const [isUpdatingPermissions, setIsUpdatingPermissions] = useState(false);
  const [isSignatureEditorValid, setIsSignatureEditorValid] = useState(true);
  const [isAsyncValidatingEmail, setIsAsyncValidatingEmail] = useState(false);

  const baseUrl = useMemo(() => {
    if (auth.organization && memberId) {
      return getPath("showMemberPath", {
        id: memberId,
        organization_id: auth.organization.id
      }).as;
    }
    return undefined;
  }, [auth.organization, memberId]);

  const params = useMemo(() => ({ type: "for_settings" }), []);

  const setCallbacks = useCallback(({ mutateData, mutateDataResource }) => {
    mutate.current = mutateData;
    mutateResource.current = mutateDataResource;
  }, []);

  const { clear, data: memberData } = useWithSWR({
    auth,
    params,
    online,
    baseUrl,
    setCallbacks,
    fetcher: showMember,
    config: DISABLE_ALL_REVALIDATION
  });

  useEffect(() => {
    return () => {
      clear();
    };
  }, [clear]);

  const getInitialValues = useCallback(({ attributes }) => {
    return {
      picture: [],
      name: attributes.name,
      email: attributes.email,
      title: attributes.title,
      phone_number: attributes.phone_number,
      timezone: timeZonesObject[attributes.timezone],
      email_signature_body: attributes.email_signature_body
    };
  }, []);

  const setFinalForm = useCallback((form) => {
    finalForm.current = form;
  }, []);

  const setOnAsyncValidation = useCallback((fn) => {
    onAsyncValidation.current = fn;
  }, []);

  const resetForm = useCallback(() => {
    setUpdatePassword(false);
    onAsyncValidation.current({
      asyncValidating: false,
      asyncValidatingMessage: ""
    });
    setTimeout(finalForm.current.reset);
  }, []);

  const removeProfilePicture = useCallback(async () => {
    if (!online) return;

    dispatchOtherReplay(removeProfilePicture);

    destroyProfilePicture(memberId).then(() => {
      mutateResource.current("member", memberId, { picture: [] });
      removeUserProfilePicture();
    });
  }, [destroyProfilePicture, memberId, online]);

  const updateInfo = useCallback(
    (values) => {
      if (!online || !isSignatureEditorValid || isAsyncValidatingEmail) return undefined;

      const data = objectToFormData({
        member: {
          name: values.name,
          email: values.email,
          title: values.title,
          timezone: values.timezone.value,
          phone_number: values.phone_number,
          new_password: values.new_password,
          current_password: values.current_password,
          confirm_password: values.confirm_password,
          email_signature_body: values.email_signature_body || null,
          profile_picture: values.picture[0] ? values.picture[0].file : undefined
        }
      });
      dispatchOtherReplay(updateInfo, values);

      return updateMember(memberId, data)
        .then((response) => {
          const res = normalizeData(response);
          mutate.current(res);
          const member = Object.values(res.member)[0];
          finalForm.current.initialize(getInitialValues(member));
          resetForm();
          openToastr(
            generalNotification({
              resource: "member",
              notificationText: "Profile updated successfully"
            })
          );
        })
        .catch((err) => parse422Errors(err, doNothing));
    },
    [
      online,
      memberId,
      resetForm,
      openToastr,
      updateMember,
      getInitialValues,
      isSignatureEditorValid,
      isAsyncValidatingEmail
    ]
  );

  const updatePermissions = useCallback(() => {
    if (!online || isUpdatingPermissions) return;

    const url = stringifyUrlAndParams(baseUrl, {
      type: "for_permissions_graph"
    });

    setIsUpdatingPermissions(true);

    showMember(url, false)
      .then((response) => {
        onMemberUpdated(response);
      })
      .catch((error) => {
        return error;
      })
      .finally(() => setIsUpdatingPermissions(false));
  }, [online, baseUrl, showMember, isUpdatingPermissions]);

  const resendEmail = useCallback(() => {
    if (!online || isResending) return undefined;

    setIsResending(true);
    dispatchOtherReplay(resendEmail);
    return confirmEmail({ email: auth.user.attributes.email })
      .then(() => {
        openToastr(
          generalNotification({
            resource: "member",
            notificationText: "Email has been sent!"
          })
        );
      })
      .catch(() => {}) // TODO add error handling?
      .finally(() => {
        setIsResending(false);
      });
  }, [auth.user?.attributes?.email, confirmEmail, isResending, online, openToastr]);

  const toggleUpdatePassword = () => {
    if (!updatePassword) {
      finalForm.current.change("current_password", undefined);
      finalForm.current.change("new_password", undefined);
      finalForm.current.change("confirm_password", undefined);
    }
    setUpdatePassword(!updatePassword);
  };

  const onEmailBlur = useCallback(
    (e, onValidation) => {
      const email = e.target.value.trim();

      // Please run async validations only if there is a text input
      if (email.length) {
        if (email.toLowerCase() === memberData.member[memberId].attributes.email.toLowerCase()) {
          onValidation({
            asyncErrorMessage: "",
            asyncValidating: false
          });
          return;
        }

        if (!online) {
          onValidation({
            asyncValidating: true,
            asyncErrorMessage: "Can't validate email when offline"
          });
          return;
        }

        onValidation({
          asyncValidating: true
        });

        asyncValidate(getPath("validateUserEmail").as, { email }).then((response) => {
          if (response.valid === false) {
            onValidation({
              asyncValidating: true,
              asyncErrorMessage: "Email already exists."
            });
          } else if (response.success) {
            const asyncErrorMessage = response.response.reason?.length
              ? response.response.did_you_mean
                ? `Did you mean ${response.response.did_you_mean}`
                : "Email is invalid"
              : "";
            onValidation({
              asyncErrorMessage,
              asyncValidating: !!asyncErrorMessage
            });
          } else {
            onValidation({
              asyncValidating: true,
              asyncErrorMessage: "Sorry, we could not validate email."
            });
          }
        });
      } else {
        onValidation({
          asyncErrorMessage: "",
          asyncValidating: false
        });
      }
    },
    [memberData?.member, memberId, online, asyncValidate]
  );

  return (
    <div className="profile-settings-wrapper">
      <div className="settings-form-container">
        <div className="settings-form-inner">
          <SuspenseComponent
            hasData
            auth={auth}
            data={memberData}
            skeleton={memberInfo}
            component={() => (
              <MemberForm
                auth={auth}
                online={online}
                memberId={memberId}
                resetForm={resetForm}
                finalForm={finalForm}
                memberData={memberData}
                updateMember={updateInfo}
                isResending={isResending}
                resendEmail={resendEmail}
                onEmailBlur={onEmailBlur}
                setFinalForm={setFinalForm}
                updatePassword={updatePassword}
                getInitialValues={getInitialValues}
                updatePermissions={updatePermissions}
                toggleUpdatePassword={toggleUpdatePassword}
                removeProfilePicture={removeProfilePicture}
                setOnAsyncValidation={setOnAsyncValidation}
                isUpdatingPermissions={isUpdatingPermissions}
                isSignatureEditorValid={isSignatureEditorValid}
                isAsyncValidatingEmail={isAsyncValidatingEmail}
                setIsSignatureEditorValid={setIsSignatureEditorValid}
                setIsAsyncValidatingEmail={setIsAsyncValidatingEmail}
              />
            )}
          />
        </div>
      </div>
    </div>
  );
};

MemberInfoTab.propTypes = {
  online: PropTypes.bool.isRequired,
  memberId: PropTypes.string.isRequired,
  openToastr: PropTypes.func.isRequired,
  showMember: PropTypes.func.isRequired,
  confirmEmail: PropTypes.func.isRequired,
  updateMember: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  destroyProfilePicture: PropTypes.func.isRequired
};

export default connect(null, {
  showMember,
  openToastr,
  confirmEmail,
  updateMember,
  asyncValidate,
  destroyProfilePicture
})(MemberInfoTab);
