import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useEffect, useCallback } from "react";

import Groups from "./groups";
import { required } from "../../../../../lib/resourceUtil/auth";
import Checkbox from "../../../../../components/inputs/checkbox";
import TextInput from "../../../../../components/inputs/textInput";
import MapVariable from "../../../../../components/people/variables/map";
import CheckboxSlider from "../../../../../components/inputs/checkboxSlider";

const FormContent = ({
  auth,
  online,
  formObj,
  formName,
  setInvalid,
  setLoading,
  mergeVariableValues,
  mapVariableAttributes
}) => {
  useEffect(() => {
    if (!mapVariableAttributes[formName]) {
      mapVariableAttributes[formName] = formObj.form_fields.reduce((res, attr) => {
        res[attr] = "";
        return res;
      }, {});
    }
  }, [formName, formObj.form_fields, mapVariableAttributes]);

  const callback = useCallback(
    (values, invalid, isLoading) => {
      mergeVariableValues[formName] = values;

      setInvalid((state) => {
        return { ...state, [formName]: invalid };
      });
      if (!isLoading) setLoading(isLoading);
    },
    [formName, mergeVariableValues, setInvalid, setLoading]
  );

  return (
    <div className="block-accordion-content">
      <div className="level">
        <div className="level-left">
          <div className="level-item">
            <p>
              <b>Total submissions: </b>
              {formObj.form_submissions_count}
            </p>
          </div>
        </div>
        <div className="level-right">
          <div className="level-item">
            <div className="toggle-block">
              <Field
                className="check"
                component={CheckboxSlider}
                id="widget-forms-toggle-1"
                name={`${formName}.enabled`}
                labelClassName="toggle-text"
              />
              <label htmlFor="widget-forms-toggle-1" className="toggle-text">
                {formObj.enabled ? "Enabled" : "Disabled"}
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="block-accordion-timeline">
        <div className="unlink-template-notification all-round">
          <div className="unlink-msg-wrapper">
            <p>
              Please add <b>html_class=&quot;{formObj.form_tag}&quot;</b> to the <b>&lt;form&gt;</b> HTML element of all
              the forms on this page to enable us track each of them.
            </p>
          </div>
        </div>

        <div className="input-group">
          <label className="input-label" htmlFor="widget-form-name">
            Form name
          </label>
          <Field
            type="text"
            validate={required}
            component={TextInput}
            className="input-text"
            placeholder="Form Name"
            name={`${formName}.name`}
          />
        </div>

        <div className="input-group">
          <div className="checkbox-group multiline">
            <Field
              className="checkbox"
              component={Checkbox}
              name={`${formName}.auto_enrich`}
              label="Auto enrich form submissions"
              labelClassName="checkbox-label has-tooltip"
            />
          </div>
        </div>

        <MapVariable
          auth={auth}
          type="widget"
          online={online}
          callback={callback}
          settings={formObj.mappings}
          attributes={mapVariableAttributes[formName]}
        />

        <hr className="user-info-divider" />

        <div className="input-group">
          <Groups auth={auth} online={online} formSubmissionFormId={formObj.id} />
        </div>
      </div>
    </div>
  );
};

FormContent.propTypes = {
  online: PropTypes.bool.isRequired,
  setInvalid: PropTypes.func.isRequired,
  setLoading: PropTypes.func.isRequired,
  formName: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  formObj: PropTypes.instanceOf(Object).isRequired,
  mergeVariableValues: PropTypes.instanceOf(Object).isRequired,
  mapVariableAttributes: PropTypes.instanceOf(Object).isRequired
};

export default FormContent;
