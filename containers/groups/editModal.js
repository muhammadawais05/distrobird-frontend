import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useState, useRef } from "react";

import getPath from "../../config/url";
import DistroModal from "../../components/modal";
import { updateGroup } from "../../actions/groups";
import { FORM_WITH_DIRT } from "../../config/form";
import asyncValidate from "../../actions/utilities/asyncValidate";
import { dispatchOtherReplay, parse422Errors } from "../../lib/object";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";

const GroupEditModal = ({ auth, group, online, updateGroup, asyncValidate, updateGroupState, disableClickHandler }) => {
  const finalForm = useRef();

  const { name } = group.attributes;

  const [open, setOpen] = useState(false);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const [error, setError] = useState(null);

  const updateErrorState = (value) => setError(value);

  const setIsAsyncValidatingNameState = (validating) => {
    if (validating !== isAsyncValidatingName) {
      setIsAsyncValidatingName(validating);
    }
  };

  const validateGroupName = (e, onAsyncValidation) => {
    const newName = e.target.value.trim();
    if (newName) {
      if (newName.toLowerCase() === group.attributes.name.toLowerCase()) {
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
      const params = { name: newName, id: group.id };
      const url = getPath("validateGroupName", {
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
  };

  const onOpenModal = () => {
    disableClickHandler(true);
    setOpen(true);
  };

  const onCloseModal = () => {
    disableClickHandler(false);
    setOpen(false);
  };

  const onSubmit = (values) => {
    if (!online) return undefined;

    dispatchOtherReplay(onSubmit, values);

    const data = { ...values };
    data.id = group.id;

    return updateGroup(data)
      .then((response) => {
        if (response.group) {
          updateGroupState(response);
          onCloseModal();
        }
      })
      .catch((err) => parse422Errors(err, updateErrorState));
  };

  const validate = (values) => {
    const errors = {};

    if (!values.name) {
      errors.name = "Group name is required.";
    }

    return errors;
  };

  return (
    <>
      <a onClick={onOpenModal} className="dropdown-item">
        Edit Group name
      </a>
      <DistroModal open={open} closeModal={onCloseModal} modalClass="create-group-modal relay-modal">
        <Form
          onSubmit={onSubmit}
          validate={validate}
          keepDirtyOnReinitialize
          initialValues={{ name }} // TODO change this
          subscription={FORM_WITH_DIRT}
          render={({ handleSubmit, dirty, submitting, hasValidationErrors, form }) => {
            finalForm.current = form;
            return (
              <form onSubmit={handleSubmit}>
                <header className="relay-modal-header">
                  <div className="relay-modal-header-text">Edit Group Name</div>
                  <div className="close-button" onClick={onCloseModal} />
                </header>
                <div className="relay-modal-body form-body">
                  {error && <p className="error-toast">{error.detail}</p>}
                  <div className="input-group">
                    <label className="input-label" htmlFor="group-name">
                      <div className="label-text">Name</div>
                    </label>
                    <AsyncValidateTextInput
                      name="name"
                      className="input-text"
                      onBlur={validateGroupName}
                      placeholder="Group name"
                      onChange={(e) => finalForm.current.change("name", e.target.value)}
                      setAsyncValidatingState={setIsAsyncValidatingNameState}
                    />
                  </div>
                </div>
                <footer className="relay-modal-footer">
                  <button type="button" onClick={onCloseModal} className="button is-outlined">
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="button is-link"
                    disabled={!online || submitting || !dirty || hasValidationErrors || isAsyncValidatingName}
                  >
                    Save Group Name
                  </button>
                </footer>
              </form>
            );
          }}
        />
      </DistroModal>
    </>
  );
};

GroupEditModal.propTypes = {
  online: PropTypes.bool.isRequired,
  updateGroup: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  updateGroupState: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  group: PropTypes.instanceOf(Object).isRequired,
  disableClickHandler: PropTypes.func.isRequired
};

export default connect(null, { updateGroup, asyncValidate })(GroupEditModal);
