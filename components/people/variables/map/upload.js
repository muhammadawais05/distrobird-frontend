import { Fragment } from "react";
import PropTypes from "prop-types";
import Parser from "html-react-parser";
import { Form, Field, FormSpy } from "react-final-form";

import {
  FORM_WITH_VALUES,
  MERGE_VARIABLES_DATA_TYPES,
  MERGE_VARIABLES_DATA_TYPES_OBJECT
} from "../../../../config/form";
import Image from "../../../image";
import SuspenseComponent from "../../../suspense";
import { doNothing } from "../../../../lib/object";
import useAppName from "../../../hooks/useAppName";
import OnFormFieldChange from "../../../onFormFieldChange";
import CheckboxSlider from "../../../inputs/checkboxSlider";
import selectInput from "../../../inputs/selectInput/selectInput";
import tooltipIconImage from "../../../../public/images/tooltip-icon.svg";
import VariablesInfoSkeleton from "../../../skeletons/modals/variableInfo";

const Upload = ({
  auth,
  headers,
  loading,
  validate,
  callback,
  attributes,
  withPreview,
  requiredAttr,
  fieldOptions,
  initialValues,
  onFieldChange,
  mergeVariables,
  onEnableChange
}) => {
  const appName = useAppName();

  const onSubmit = doNothing;
  const generatePreview = (header, values) => {
    let str = "";

    if (values[`type-${header}`] && values[`type-${header}`].value == "Date") {
      str = (
        <div className="relay-modal-table-column has-date">
          <div className="tooltip-wrapper">
            <p className="tooltip-label">{attributes[header]}</p>
            <div className="tooltip-group">
              <Image className="tooltip-icon" src={tooltipIconImage} alt="tooltip icon" />
              <div className="tooltip-container">
                <div className="tooltip-content">
                  <p>Date should be in yyyy-mm-dd format</p>
                  <div className="tooltip-content-ext" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    } else {
      str = <div className="relay-modal-table-column">{attributes[header]}</div>;
    }
    return str;
  };

  const renderVariablesSkeleton = () => <VariablesInfoSkeleton />;

  const renderForm = () => {
    return (
      <Form
        onSubmit={onSubmit}
        validate={validate}
        initialValues={initialValues}
        subscription={FORM_WITH_VALUES}
        render={({ form, values, errors, invalid, handleSubmit }) => {
          return (
            <form noValidate="" onSubmit={handleSubmit}>
              <div className="relay-modal-body form-body  no-scroll">
                {invalid && <p className="error-toast">{Parser(errors[requiredAttr])}</p>}
                <p className="relay-modal-info">Select data type and map columns to continue</p>

                <div className="relay-modal-table for-csv-import">
                  <div className="relay-modal-table-row">
                    <div className="relay-modal-table-column head">
                      <div className="toggle-block">
                        <CheckboxSlider
                          name="enableAll"
                          className="check"
                          onChange={(evt) => {
                            headers.map((header) => {
                              form.change(`enable-${header}`, evt.target.checked);
                            });
                          }}
                          checked={headers.every((header) => values[`enable-${header}`])}
                        />
                      </div>
                    </div>
                    <div className="relay-modal-table-column head">Fields</div>
                    <div className="relay-modal-table-column head">{`${appName}`} Fields</div>
                    <div className="relay-modal-table-column head">Data Type</div>
                    {withPreview && <div className="relay-modal-table-column head">Preview</div>}
                  </div>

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
                        key={header}
                        className={`relay-modal-table-row ${values[`enable-${header}`] ? "" : "disabled"}`}
                      >
                        <div className="relay-modal-table-column">
                          <div className="toggle-block">
                            <Field className="check" name={`enable-${header}`} component={CheckboxSlider} />
                          </div>
                        </div>

                        <div className="relay-modal-table-column">{header}</div>

                        <div className="relay-modal-table-column input-group">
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

                        <div className="relay-modal-table-column input-group">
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

                        {withPreview && generatePreview(header, values)}
                      </div>
                    </Fragment>
                  ))}
                </div>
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
          );
        }}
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

Upload.propTypes = {
  loading: PropTypes.bool.isRequired,
  validate: PropTypes.func.isRequired,
  callback: PropTypes.func.isRequired,
  withPreview: PropTypes.bool.isRequired,
  onFieldChange: PropTypes.func.isRequired,
  requiredAttr: PropTypes.string.isRequired,
  onEnableChange: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  headers: PropTypes.instanceOf(Array).isRequired,
  attributes: PropTypes.instanceOf(Object).isRequired,
  fieldOptions: PropTypes.instanceOf(Array).isRequired,
  initialValues: PropTypes.instanceOf(Object).isRequired,
  mergeVariables: PropTypes.instanceOf(Object).isRequired
};

export default Upload;
