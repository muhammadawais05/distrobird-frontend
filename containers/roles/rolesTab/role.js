import dayjs from "dayjs";
import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import relativeTime from "dayjs/plugin/relativeTime";
import { useRef, useMemo, useState, useCallback } from "react";

import getPath from "../../../config/url";
import DestroyModal from "./destroyModal";
import Image from "../../../components/image";
import { updateRole } from "../../../actions/roles";
import DistroModal from "../../../components/modal";
import { FORM_SUBSCRIPTION } from "../../../config/form";
import Dropdown from "../../../components/dropdowns/dropdown";
import asyncValidate from "../../../actions/utilities/asyncValidate";
import moreHorizontalImage from "../../../public/images/more-horizontal.png";
import AsyncValidateTextInput from "../../../components/fields/asyncTextInput";
import { doNothing, parse422Errors, dispatchOtherReplay } from "../../../lib/object";

dayjs.extend(relativeTime);

const Role = ({
  auth,
  role,
  online,
  updateRole,
  asyncValidate,
  selectedRoleId,
  mutateRolesData,
  setSelectedRoleId,
  mutateRolesDataResource
}) => {
  const finalForm = useRef();
  const initialValues = useMemo(() => ({ name: role.attributes.name }), [role]);

  const [editMode, setEditMode] = useState(false);
  const [showDeleteModal, setshowDeleteModal] = useState(false);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const onSubmit = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(onSubmit, values);

      return updateRole({ ...values, roleId: role.id })
        .then((response) => {
          mutateRolesData(response);
          setEditMode(false);
        })
        .catch((err) => parse422Errors(err, doNothing));
    },
    [mutateRolesData, online, role.id, updateRole]
  );

  const triggerEdit = useCallback((e) => {
    e.stopPropagation();
    setEditMode(true);
  }, []);

  const triggerDelete = useCallback((e) => {
    e.stopPropagation();
    setshowDeleteModal(true);
  }, []);

  const active = selectedRoleId === role.id;

  const setValidatingName = useCallback(
    (validating) => {
      if (validating !== isAsyncValidatingName) {
        setIsAsyncValidatingName(validating);
      }
    },
    [isAsyncValidatingName]
  );

  const onBlur = useCallback(
    (e, onAsyncValidation) => {
      const name = e.target.value.trim();
      if (name) {
        if (name.toLowerCase() === role.attributes.name.toLowerCase()) {
          onAsyncValidation({ asyncValidating: false, asyncErrorMessage: "" });
          return;
        }

        if (!online) {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Can't validate name when offline"
          });
          return;
        }

        onAsyncValidation({ asyncValidating: true });

        const params = { name };
        if (role) params.id = role.id;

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
    [asyncValidate, auth.organization?.id, online, role]
  );

  const renderEditView = useCallback(() => {
    return (
      <Form
        onSubmit={onSubmit}
        initialValues={initialValues}
        subscription={FORM_SUBSCRIPTION}
        render={({ form, errors, submitting, handleSubmit, hasValidationErrors }) => {
          finalForm.current = form;
          return (
            <div onClick={() => setSelectedRoleId(role.id)} className={`role-content-item${active ? " active" : ""}`}>
              <div className="form-wrap is-active">
                <form onSubmit={handleSubmit}>
                  <AsyncValidateTextInput
                    name="name"
                    id="role-name"
                    placeholder=""
                    onBlur={onBlur}
                    error={errors.name}
                    className="dynamic-input"
                    onClick={(e) => e.stopPropagation()}
                    setAsyncValidatingState={setValidatingName}
                    validate={(val) => (val ? undefined : "Required")}
                    onChange={(e) => form.change("name", e.target.value)}
                  />
                  <button
                    type="submit"
                    className="button is-small is-rounded"
                    disabled={submitting || isAsyncValidatingName || hasValidationErrors}
                  >
                    Save
                  </button>
                </form>
                <small className="">{dayjs(role.attributes.created_at).fromNow()}</small>
              </div>
            </div>
          );
        }}
      />
    );
  }, [
    active,
    onBlur,
    role.id,
    onSubmit,
    initialValues,
    setValidatingName,
    setSelectedRoleId,
    isAsyncValidatingName,
    role.attributes.created_at
  ]);

  const renderShowView = useCallback(
    () => (
      <div onClick={() => setSelectedRoleId(role.id)} className={`role-content-item${active ? " active" : ""}`}>
        <div className="form-wrap">
          <h5 className="role-item-title">{role.attributes.name}</h5>
          <small className="">{dayjs(role.attributes.created_at).fromNow()}</small>
        </div>
        {(role.attributes.can_edit || role.attributes.can_delete) && (
          <div className="dropdown is-right">
            <Dropdown
              Child={({ closeDropdown }) => (
                <div className="dropdown-content">
                  {role.attributes.can_edit && (
                    <a onClick={triggerEdit} className="dropdown-item">
                      Edit
                    </a>
                  )}
                  {role.attributes.can_delete && (
                    <a className="dropdown-item" onClick={triggerDelete}>
                      Delete
                    </a>
                  )}
                </div>
              )}
              Trigger={({ onClick }) => (
                <Image
                  width="32"
                  alt="click here"
                  onClick={(e) => {
                    e.stopPropagation();
                    onClick();
                  }}
                  src={moreHorizontalImage}
                />
              )}
              contentWrapperClassName="dropdown-menu input-options is-opened"
            />
          </div>
        )}
      </div>
    ),
    [
      active,
      role.id,
      triggerEdit,
      triggerDelete,
      setSelectedRoleId,
      role.attributes.name,
      role.attributes.can_edit,
      role.attributes.can_delete,
      role.attributes.created_at
    ]
  );

  const renderDestroyModal = useCallback(() => {
    return (
      <DistroModal
        open={showDeleteModal}
        modalClass="create-group-modal relay-modal"
        closeModal={() => setshowDeleteModal(false)}
      >
        <DestroyModal
          auth={auth}
          role={role}
          online={online}
          onCloseModal={() => setshowDeleteModal(false)}
          removeRole={() => mutateRolesDataResource("role", role.id)}
        />
      </DistroModal>
    );
  }, [auth, mutateRolesDataResource, online, role, showDeleteModal]);

  return (
    <>
      {renderDestroyModal()}
      {editMode ? renderEditView() : renderShowView()}
    </>
  );
};

Role.defaultProps = {
  selectedRoleId: undefined
};

Role.propTypes = {
  selectedRoleId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  updateRole: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  mutateRolesData: PropTypes.func.isRequired,
  setSelectedRoleId: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  role: PropTypes.instanceOf(Object).isRequired,
  mutateRolesDataResource: PropTypes.func.isRequired
};

export default connect(null, { asyncValidate, updateRole })(Role);
