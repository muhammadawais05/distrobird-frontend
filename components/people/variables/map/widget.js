import { Fragment } from "react";
import PropTypes from "prop-types";
import Parser from "html-react-parser";
import { Form, Field, FormSpy } from "react-final-form";

import {
  FORM_WITH_VALUES,
  MERGE_VARIABLES_DATA_TYPES,
  MERGE_VARIABLES_DATA_TYPES_OBJECT
} from "../../../../config/form";
import SuspenseComponent from "../../../suspense";
import { doNothing } from "../../../../lib/object";
import OnFormFieldChange from "../../../onFormFieldChange";
import CheckboxSlider from "../../../inputs/checkboxSlider";
import selectInput from "../../../inputs/selectInput/selectInput";
import VariablesInfoSkeleton from "../../../skeletons/modals/variableInfo";

const Widget = ({
  auth,
  headers,
  loading,
  validate,
  callback,
  requiredAttr,
  fieldOptions,
  initialValues,
  onFieldChange,
  mergeVariables,
  onEnableChange
}) => {
  const onSubmit = doNothing;

  // TODO check that form in a form is ok when submitting ---------------------------------------

  // TODO change this skeleton ---------------------------------------------------------------
  const renderVariablesSkeleton = () => <VariablesInfoSkeleton />;

  const renderForm = () => {
    return (
      <Form
        onSubmit={onSubmit}
        validate={validate}
        initialValues={initialValues}
        subscription={FORM_WITH_VALUES}
        render={({ form, values, errors, invalid, handleSubmit }) => (
          <form noValidate="" onSubmit={handleSubmit}>
            <div className="input-group">
              <label className="input-label">Configure form field mapping</label>

              {invalid && <p className="error-toast">{Parser(errors[requiredAttr])}</p>}

              {headers.map((header) => (
                <Fragment key={header}>
                  <OnFormFieldChange
                    field={`field-${header}`}
                    onChange={(value, prevVal) => onFieldChange(value, prevVal, form, header)}
                  />
                  <OnFormFieldChange
                    field={`enable-${header}`}
                    onChange={(value) => onEnableChange(value, form, header)}
                  />

                  <div
                    className={`input-sub-group-child ${
                      values[`enable-${header}`] ? "" : "disabled" // TODO David needs to provide a disabled UI .. this is roughly the code we use in other places.. pls ask David about it
                    }`}
                  >
                    <label className="input-label">
                      <div className="toggle-block is-marginless">
                        <Field
                          label={header}
                          className="check"
                          name={`enable-${header}`}
                          component={CheckboxSlider}
                          labelClassName="toggle-text"
                        />
                      </div>
                    </label>
                    <div className="single-line">
                      <div className="single-line-child">
                        <Field
                          clearable
                          searchable
                          options={fieldOptions}
                          component={selectInput}
                          name={`field-${header}`}
                          className="select-option"
                          placeholder="Leave blank for default"
                          disabled={!values[`enable-${header}`]}
                        />
                      </div>
                      <div className="single-line-child">
                        <Field
                          searchable
                          component={selectInput}
                          name={`type-${header}`}
                          className="select-option"
                          placeholder="Select data type"
                          disabled={!values[`enable-${header}`]}
                          options={
                            values[`field-${header}`]
                              ? [
                                  MERGE_VARIABLES_DATA_TYPES_OBJECT[
                                    mergeVariables[values[`field-${header}`].value].type
                                  ]
                                ]
                              : MERGE_VARIABLES_DATA_TYPES
                          }
                        />
                      </div>
                    </div>
                  </div>
                </Fragment>
              ))}
            </div>

            {/*
              // TODO revisit formspy warning from 16.13.1. see https://github.com/final-form/react-final-form/issues/751 ..
              // TODO settimeout is a temp fix
          */}
            <FormSpy
              subscription={FORM_WITH_VALUES}
              onChange={(props) => setTimeout(() => callback(props.values, props.invalid, loading), 0)}
            />
          </form>
        )}
      />
    );
  };

  return (
    <SuspenseComponent
      hasData
      auth={auth}
      component={renderForm}
      data={!loading || undefined}
      skeleton={renderVariablesSkeleton}
    />
  );
};

Widget.propTypes = {
  loading: PropTypes.bool.isRequired,
  validate: PropTypes.func.isRequired,
  callback: PropTypes.func.isRequired,
  onFieldChange: PropTypes.func.isRequired,
  requiredAttr: PropTypes.string.isRequired,
  onEnableChange: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  headers: PropTypes.instanceOf(Array).isRequired,
  fieldOptions: PropTypes.instanceOf(Array).isRequired,
  initialValues: PropTypes.instanceOf(Object).isRequired,
  mergeVariables: PropTypes.instanceOf(Object).isRequired
};

export default Widget;
