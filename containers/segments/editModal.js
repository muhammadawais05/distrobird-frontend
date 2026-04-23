import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useState, useRef } from "react";

import getPath from "../../config/url";
import DistroModal from "../../components/modal";
import { FORM_SUBSCRIPTION } from "../../config/form";
import { updateSegment } from "../../actions/segments";
import asyncValidate from "../../actions/utilities/asyncValidate";
import { dispatchOtherReplay, parse422Errors } from "../../lib/object";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";

const SegmentEditModal = ({
  auth,
  online,
  segment,
  asyncValidate,
  updateSegment,
  updateSegmentState,
  disableClickHandler
}) => {
  const name = segment.attributes ? segment.attributes.name : "";

  const finalForm = useRef();

  const [open, setOpen] = useState(false);
  const [isAsyncValidatingName, setIsAsyncValidatingName] = useState(false);

  const [error, setError] = useState(null);

  const updateErrorState = (value) => setError(value);

  const setIsAsyncValidatingNameState = (validating) => {
    if (validating !== isAsyncValidatingName) {
      setIsAsyncValidatingName(validating);
    }
  };

  const validateSegmentName = (e, onAsyncValidation) => {
    const newName = e.target.value.trim();
    if (newName) {
      if (newName.toLowerCase() === segment.attributes.name.toLowerCase()) {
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
      const params = { name: newName, id: segment.id };
      const url = getPath("validateSegmentName", {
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

    const data = values;
    data.id = segment.id;
    dispatchOtherReplay(onSubmit, values);
    return updateSegment(data)
      .then((response) => {
        if (response.segment) {
          updateSegmentState({ segment: response.segment });
          onCloseModal();
        }
      })
      .catch((err) => parse422Errors(err, updateErrorState));
  };

  const validate = (values) => {
    const errors = {};

    if (!values.name) {
      errors.name = "Segment name is required.";
    }

    return errors;
  };

  return (
    <>
      <a onClick={onOpenModal} className="dropdown-item">
        Edit Segment Name
      </a>
      <DistroModal open={open} closeModal={onCloseModal} modalClass="create-group-modal relay-modal">
        <Form
          keepDirtyOnReinitialize
          initialValues={{ name }} // TODO change this
          onSubmit={onSubmit}
          validate={validate}
          subscription={FORM_SUBSCRIPTION}
          render={({ handleSubmit, submitting, hasValidationErrors, form }) => {
            finalForm.current = form;
            return (
              <form onSubmit={handleSubmit}>
                <header className="relay-modal-header">
                  <div className="relay-modal-header-text">Edit Segment Name</div>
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
                      id="segment-name"
                      className="input-text"
                      placeholder="Segment name"
                      onBlur={validateSegmentName}
                      setAsyncValidatingState={setIsAsyncValidatingNameState}
                      onChange={(e) => finalForm.current.change("name", e.target.value)}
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
                    disabled={!online || hasValidationErrors || submitting || isAsyncValidatingName}
                  >
                    Save Segment Name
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

SegmentEditModal.defaultProps = {
  segment: {}
};

SegmentEditModal.propTypes = {
  online: PropTypes.bool.isRequired,
  segment: PropTypes.instanceOf(Object),
  updateSegment: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  updateSegmentState: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  disableClickHandler: PropTypes.func.isRequired
};

export default connect(null, { updateSegment, asyncValidate })(SegmentEditModal);
