import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useRef, useEffect, useCallback } from "react";

import Froala from "./froala";
import FroalaInput from "../../inputs/froalaInput";
import { getPlainText } from "../../../lib/object";
import { SUBJECT_DIMENSIONS } from "../../../lib/resourceUtil/templates";

const Email = ({
  auth,
  isValid,
  disabled,
  validate,
  dimensions,
  showSubject,
  onInitialize,
  fieldsComponent,
  fieldNamePrefix,
  setContentInsertMethod,
  setToggleToolbarMethod
}) => {
  const insertInBody = useRef();
  const insertInSubject = useRef();
  const focusedField = useRef(`${fieldNamePrefix}body`);

  const setFocusedField = useCallback((_, fieldName) => {
    focusedField.current = fieldName;
  }, []);

  const insertIntoField = useCallback(
    (content) => {
      if (typeof content === "string") {
        if (focusedField.current === `${fieldNamePrefix}body`) {
          insertInBody.current(content);
        } else {
          insertInSubject.current(content);
        }
      }
    },
    [fieldNamePrefix]
  );

  const setSubjectInsertMethod = useCallback((func) => {
    insertInSubject.current = func;
  }, []);

  const setBodyInsertMethod = useCallback((func) => {
    insertInBody.current = func;
  }, []);

  useEffect(() => setContentInsertMethod(insertIntoField), [insertIntoField, setContentInsertMethod]);

  return (
    <>
      {showSubject && (
        <div className="email-details-wrapper">
          <div className="email-details-group">
            {fieldsComponent?.()}
            <div className="email-details-input-group input-group">
              <Field
                type="text"
                multiLine={false}
                disabled={disabled}
                placeholder="Subject:"
                component={FroalaInput}
                editorClass="oneline-text"
                config={SUBJECT_DIMENSIONS}
                onInitialize={onInitialize}
                onFroalaFocus={setFocusedField}
                name={`${fieldNamePrefix}subject`}
                setInsertMethod={setSubjectInsertMethod}
                validate={(val) => validate?.(getPlainText(val), "Subject")}
              />
            </div>
          </div>
        </div>
      )}

      <div className="input-group email-input">
        <Field
          auth={auth}
          component={Froala}
          disabled={disabled}
          dimensions={dimensions}
          onFocus={setFocusedField}
          name={`${fieldNamePrefix}body`}
          setIsEditorInitialized={onInitialize}
          setInsertMethod={setBodyInsertMethod}
          validate={(val) => validate?.(val, "Message")}
          setToggleToolbarMethod={setToggleToolbarMethod}
        />
        {isValid ? null : <p className="error-text">You have exceeded the limit</p>}
      </div>
    </>
  );
};

Email.defaultProps = {
  disabled: false,
  validate: undefined,
  fieldsComponent: undefined
};

Email.propTypes = {
  disabled: PropTypes.bool,
  validate: PropTypes.func,
  fieldsComponent: PropTypes.func,
  isValid: PropTypes.bool.isRequired,
  showSubject: PropTypes.bool.isRequired,
  onInitialize: PropTypes.func.isRequired,
  fieldNamePrefix: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  setContentInsertMethod: PropTypes.func.isRequired,
  setToggleToolbarMethod: PropTypes.func.isRequired,
  dimensions: PropTypes.instanceOf(Object).isRequired
};

export default Email;
