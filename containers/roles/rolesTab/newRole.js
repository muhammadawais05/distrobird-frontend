import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRef, useState, useCallback } from "react";

import getPath from "../../../config/url";
import Image from "../../../components/image";
import { createRole } from "../../../actions/roles";
import { FORM_WITH_VALUES } from "../../../config/form";
import { checkMemberCan } from "../../common/can/member";
import { CREATE_ROLES } from "../../../config/ability/constants";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import generalNotification from "../../../lib/notifications/general";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import AsyncValidateTextInput from "../../../components/fields/asyncTextInput";
import icons8BuyUpgradeImage from "../../../public/images/icons8-buy-upgrade.svg";
import { doNothing, parse422Errors, dispatchOtherReplay } from "../../../lib/object";
import FeatureUpgradeTrigger1 from "../../../components/payment/featureUpgradeTrigger1";

const CREATE_ACTIONS = [CREATE_ROLES];

const NewRole = ({ auth, online, openToastr, createRole, asyncValidate, mutateRolesData, setSelectedRoleId }) => {
  const finalForm = useRef();
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const canCreateRole = checkMemberCan({ auth, actions: CREATE_ACTIONS });

  const renderUpgradeTrigger = useCallback(
    () => (
      <div className="upgrade-container">
        <Image src={icons8BuyUpgradeImage} alt="" />
        <FeatureUpgradeTrigger1
          permissionValue
          featureKey="custom_roles"
          permissionKey="custom_roles_allowed"
          title="Upgrade to create custom role"
        />
      </div>
    ),
    []
  );

  const onSubmit = useCallback(
    (values) => {
      if (!online || !values.name || !canCreateRole) return undefined;

      dispatchOtherReplay(onSubmit, values);

      return createRole(values)
        .then((response) => {
          mutateRolesData(response);
          setTimeout(finalForm.current.reset);
          setSelectedRoleId(Object.values(response.role)[0].attributes.id);
          openToastr(
            generalNotification({
              resource: "roles",
              notificationText: "Role created successfully"
            })
          );
        })
        .catch((err) => parse422Errors(err, doNothing));
    },
    [createRole, canCreateRole, mutateRolesData, online, openToastr, setSelectedRoleId]
  );

  const setValidatingName = useCallback(
    (validating) => {
      if (validating !== isAsyncValidatingName) {
        setIsAsyncValidatingName(validating);
      }
    },
    [isAsyncValidatingName]
  );

  const validateRoleName = useCallback(
    (e, onAsyncValidation) => {
      const name = e.target.value.trim();
      if (name) {
        if (!online) {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Can't validate name when offline"
          });
          return;
        }

        onAsyncValidation({ asyncValidating: true });

        const params = { name };

        const url = getPath("validateRoleName", {
          organization_id: auth.organization.id
        }).as;

        asyncValidate(url, params).then((response) => {
          if (response.valid) {
            onAsyncValidation({ asyncValidating: false });
          } else {
            onAsyncValidation({
              asyncValidating: true,
              asyncErrorMessage: "Name has been taken"
            });
          }
        });
      } else {
        onAsyncValidation({ asyncErrorMessage: "", asyncValidating: false });
      }
    },
    [asyncValidate, auth.organization.id, online]
  );

  return (
    <div className="role-content-item">
      <div className="input-group">
        <label className="input-label">Create new role</label>
        <Form
          onSubmit={onSubmit}
          subscription={FORM_WITH_VALUES}
          render={({ form, errors, values, submitting, handleSubmit, hasValidationErrors }) => {
            finalForm.current = form;
            return (
              <form onSubmit={handleSubmit}>
                <div className="input-wrapper">
                  <AsyncValidateTextInput
                    name="name"
                    hideErrorText
                    id="role-name"
                    placeholder="Name"
                    error={errors.name}
                    className="input-text"
                    onBlur={validateRoleName}
                    setAsyncValidatingState={setValidatingName}
                    onChange={(e) => form.change("name", e.target.value)}
                  />
                  <button
                    type="submit"
                    disabled={submitting || !values.name || hasValidationErrors || isAsyncValidatingName}
                    className={`button is-rounded upgrade-dropdown${submitting ? " is-loading-custom" : ""}`}
                  >
                    Save
                    {!canCreateRole && renderUpgradeTrigger()}
                  </button>
                </div>
              </form>
            );
          }}
        />
      </div>
    </div>
  );
};

NewRole.defaultProps = {};

NewRole.propTypes = {
  online: PropTypes.bool.isRequired,
  openToastr: PropTypes.func.isRequired,
  createRole: PropTypes.func.isRequired,
  mutateRolesData: PropTypes.func.isRequired,
  setSelectedRoleId: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { createRole, openToastr, asyncValidate })(NewRole);
