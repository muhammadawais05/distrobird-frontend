import PropTypes from "prop-types";
import { useCallback } from "react";
import { connect } from "react-redux";
import { Field } from "react-final-form";
import Skeleton from "react-loading-skeleton";

import getPath from "../../config/url";
import Image from "../../components/image";
import TextArea from "../../components/inputs/textarea";
import RadioInput from "../../components/inputs/radioInput";
import { runOptions } from "../../lib/resourceUtil/workflows";
import asyncValidate from "../../actions/utilities/asyncValidate";
import tooltipIconImage from "../../public/images/tooltip-icon.svg";
import AsyncValidateTextInput from "../../components/fields/asyncTextInput";

const WorkflowFields = ({
  rule,
  auth,
  form,
  online,
  loading,
  showRunMode,
  asyncValidate,
  isAsyncValidatingName,
  setIsAsyncValidatingName
}) => {
  const validateRuleName = useCallback(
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

        if (rule && name.toLowerCase() === rule.attributes.name.toLowerCase()) {
          onAsyncValidation({ asyncValidating: false });
          return;
        }

        onAsyncValidation({ asyncValidating: true });

        const params = { name };
        if (rule) params.id = rule.id;

        const url = getPath("validateRuleName", {
          organization_id: auth.organization.id
        }).as;

        asyncValidate(url, params).then((response) => {
          if (response.valid) {
            onAsyncValidation({ asyncValidating: false });
          } else {
            onAsyncValidation({
              asyncValidating: true,
              asyncErrorMessage: "Name already exist!"
            });
          }
        });
      } else {
        onAsyncValidation({ asyncErrorMessage: "", asyncValidating: false });
      }
    },
    [asyncValidate, auth.organization.id, online, rule]
  );

  const setIsAsyncValidatingNameState = useCallback(
    (validating) => {
      if (validating !== isAsyncValidatingName) setIsAsyncValidatingName(validating);
    },
    [isAsyncValidatingName, setIsAsyncValidatingName]
  );

  const getSkeleton = () => <Skeleton width={310} height={35} />;

  return (
    <>
      <div className="input-group">
        <label className="input-label" htmlFor="workflow-name">
          <div className="label-text">Name</div>
        </label>
        {loading ? (
          getSkeleton()
        ) : (
          <AsyncValidateTextInput
            name="name"
            className="input-text"
            onBlur={validateRuleName}
            placeholder="Ex. Auto tag VIP customers"
            onChange={(e) => form.change("name", e.target.value)}
            setAsyncValidatingState={setIsAsyncValidatingNameState}
          />
        )}
      </div>
      <div className="input-group">
        <label className="input-label" htmlFor="workflow-name">
          <div className="label-text">Description (Optional)</div>
        </label>
        {loading ? getSkeleton() : <Field name="description" component={TextArea} className="input-textarea" />}
      </div>
      {showRunMode && (
        <div className="input-group">
          <label className="input-label" htmlFor="run-setting">
            <div className="label-text">Run</div>
          </label>
          <div className="radio-button-group y-axis">
            {runOptions.map((option) => (
              <div key={option.value} className="radio-button-wrapper">
                <Field
                  type="radio"
                  name="run_mode"
                  value={option.value}
                  label={option.label}
                  component={RadioInput}
                  className="radio-button"
                  labelClassName="radio-button-label"
                />
                &nbsp;
                <div className="tooltip-group">
                  <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                  <div className="tooltip-content top">
                    Contact(s) are removed from this step if no response for the set day(s)/hour(s)
                    <div className="tooltip-content-ext" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </>
  );
};

WorkflowFields.defaultProps = {
  loading: false,
  rule: undefined,
  showRunMode: true
};

WorkflowFields.propTypes = {
  loading: PropTypes.bool,
  showRunMode: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  rule: PropTypes.instanceOf(Object),
  asyncValidate: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  isAsyncValidatingName: PropTypes.bool.isRequired,
  setIsAsyncValidatingName: PropTypes.func.isRequired
};

export default connect(null, { asyncValidate })(WorkflowFields);
