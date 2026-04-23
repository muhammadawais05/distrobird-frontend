import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRef, useMemo, useEffect, useCallback } from "react";

import { doNothing, parse422Errors, dispatchOtherReplay } from "../../../lib/object";
import getPath from "../../../config/url";
import { updateRole } from "../../../actions/roles";
import { FORM_WITH_VALUES } from "../../../config/form";
import Checkbox from "../../../components/inputs/checkbox";
import SuspenseComponent from "../../../components/suspense";
import { useWithSWR } from "../../../components/swr/withSWR";
import { DISABLE_ALL_REVALIDATION } from "../../../config/swr";
import generalNotification from "../../../lib/notifications/general";
import CheckboxSlider from "../../../components/inputs/checkboxSlider";
import { openToastr } from "../../../reducers/toastrBox/toastrBoxReducer";
import PermissionSkeleton from "../../../components/skeletons/roles/permission";
import getPermissionGroups from "../../../actions/permissionGroups/getPermissionGroups";

const PermissionsTab = ({
  auth,
  role,
  online,
  openToastr,
  updateRole,
  permissions,
  isValidating,
  mutateDataResource,
  getPermissionGroups
}) => {
  const dirty = useRef(false);
  const finalForm = useRef();
  const initialValues = useRef();

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id) return "";

    return getPath("getPermissionGroupsPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization?.id]);

  const { data } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetcher: getPermissionGroups,
    config: DISABLE_ALL_REVALIDATION
  });

  const buildInitialValues = useCallback(() => {
    const obj = {};
    if (data && role && permissions) {
      Object.values(data.permission_group).forEach(({ attributes: { id, permission_ids: permissionIds } }) => {
        obj[id] = {};
        let checked = false;
        const permissionsObj = {};
        permissionIds.forEach((permissionId) => {
          if (permissions[permissionId]) {
            checked = true;
            permissionsObj[permissionId] = true;
          }
        });
        if (checked) obj[`group-${id}`] = permissionsObj;
      });
    }
    initialValues.current = obj;
  }, [role, data, permissions]);

  if (data && !initialValues.current) {
    buildInitialValues();
  }

  useEffect(() => {
    dirty.current = false;
    buildInitialValues();
    finalForm.current?.initialize(initialValues.current);
  }, [buildInitialValues]);

  const onChange = (id, form, values, permissionId) => {
    if (role.attributes.can_edit) {
      const groupValues = {
        ...(values[`group-${id}`] || {})
      };
      groupValues[permissionId] = !groupValues[permissionId];
      dirty.current = true;
      form.change(`group-${id}`, groupValues);
    }
  };

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(onSubmit, values);

      const permisionIds = [];
      Object.values(values).forEach((obj) => {
        Object.keys(obj).forEach((key) => {
          if (obj[key]) permisionIds.push(key);
        });
      });

      return updateRole({ permission_ids: permisionIds, roleId: role.id })
        .then((response) => {
          dirty.current = false;
          mutateDataResource("permission", undefined, undefined, response.permission);
          openToastr(
            generalNotification({
              resource: "roles",
              notificationText: "Permissions updated successfully"
            })
          );
        })
        .catch((err) => parse422Errors(err, doNothing));
    },
    [mutateDataResource, online, role?.id, updateRole, openToastr]
  );

  return (
    <Form
      onSubmit={onSubmit}
      subscription={FORM_WITH_VALUES}
      initialValues={initialValues.current}
      render={({ form, values, submitting, handleSubmit, hasValidationErrors }) => {
        finalForm.current = form;
        return (
          <SuspenseComponent
            hasData
            auth={auth}
            skeleton={() => (
              <div className="roles-permissions-container">
                <div className="role-content-header">Permissions</div>
                <PermissionSkeleton />
                <PermissionSkeleton />
                <PermissionSkeleton />
              </div>
            )}
            data={data && !isValidating ? role : undefined}
            component={() => (
              <div className="roles-permissions-container">
                <div className="role-content-header">
                  Permissions
                  {dirty.current && (
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className={`button is-rounded${submitting ? " is-loading-custom" : ""}`}
                      disabled={submitting || hasValidationErrors}
                    >
                      <b>Save</b>
                    </button>
                  )}
                </div>
                <div className="role-content-body">
                  {Object.values(data.permission_group).map(
                    ({ attributes: { id, name, description, permission_ids: permissionIds } }) => {
                      return (
                        <div key={id} className="role-permission-block">
                          <div className="role-permission-block-body">
                            <div className="role-permission-block-head">
                              <div className="toggle-block">
                                <CheckboxSlider
                                  className="check"
                                  name={`group-${id}`}
                                  labelClassName="toggle-text"
                                  checked={!!values[`group-${id}`]}
                                  disabled={submitting || !role.attributes.can_edit}
                                  onChange={(e) => {
                                    if (role.attributes.can_edit) {
                                      dirty.current = true;
                                      if (e.target.checked) {
                                        form.change(e.target.name, {});
                                      } else {
                                        form.change(e.target.name, undefined);
                                      }
                                    }
                                  }}
                                />
                              </div>
                              <div className="role-permission-block-head-text">{name}</div>
                            </div>
                            <div className="role-permission-block-desc">{description}</div>
                          </div>
                          {values[`group-${id}`] ? (
                            <div className="role-permission-select-wrapper">
                              {permissionIds.map((permissionId) => {
                                const permission = data.permission[permissionId];
                                return (
                                  <div key={permissionId} className="checkbox-group">
                                    <Checkbox
                                      onChange={() => {
                                        onChange(id, form, values, permissionId);
                                      }}
                                      name={permissionId}
                                      className="checkbox"
                                      labelClassName="checkbox-label"
                                      disabled={submitting || !role.attributes.can_edit}
                                      checked={!!values[`group-${id}`]?.[permissionId]}
                                      label={`&nbsp; ${permission.attributes.name}`}
                                    />
                                  </div>
                                );
                              })}
                            </div>
                          ) : (
                            ""
                          )}
                        </div>
                      );
                    }
                  )}
                </div>
              </div>
            )}
          />
        );
      }}
    />
  );
};

PermissionsTab.defaultProps = {
  role: undefined,
  permissions: undefined
};

PermissionsTab.propTypes = {
  online: PropTypes.bool.isRequired,
  role: PropTypes.instanceOf(Object),
  openToastr: PropTypes.func.isRequired,
  updateRole: PropTypes.func.isRequired,
  isValidating: PropTypes.bool.isRequired,
  permissions: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  mutateDataResource: PropTypes.func.isRequired,
  getPermissionGroups: PropTypes.func.isRequired
};

export default connect(null, { openToastr, updateRole, getPermissionGroups })(PermissionsTab);
