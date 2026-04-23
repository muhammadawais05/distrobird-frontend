import PropTypes from "prop-types";
import { connect } from "react-redux";
import { createSelector } from "reselect";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import Widget from "./widget";
import Upload from "./upload";
import getPath from "../../../../config/url";
import { useWithSWR } from "../../../swr/withSWR";
import makeGetIds from "../../../../selectors/ids";
import { isPresent } from "../../../../lib/object";
import { getMergeVariables } from "../../../../actions/mergeVariables";
import { mergeVariablesParams } from "../../../../lib/resourceUtil/people";
import { REQUIRED_ATTRS, MERGE_VARIABLES_DATA_TYPES_OBJECT } from "../../../../config/form";

const headersSelector = (data) => data;
const settingsSelector = (_, settings) => settings;
const mergeVariablesSelector = (_, __, mergeVariables) => mergeVariables;
const makeGetInitialValues = () =>
  createSelector(headersSelector, settingsSelector, mergeVariablesSelector, (headers, settings, mergeVariables) => {
    const hasSettings = Object.keys(settings).length > 0;
    return headers.reduce((obj, header) => {
      // disable all fields if settings exists. They will be re-enabled below.

      obj[`enable-${header}`] = !hasSettings;
      obj[`type-${header}`] = MERGE_VARIABLES_DATA_TYPES_OBJECT.String;

      if (hasSettings) {
        if (mergeVariables[settings[header]]) {
          obj[`field-${header}`] = {
            value: settings[header],
            label: settings[header]
          };
          obj[`type-${header}`] = MERGE_VARIABLES_DATA_TYPES_OBJECT[mergeVariables[settings[header]].type];
          obj[`enable-${header}`] = true;
        }
      } else if (mergeVariables[header]) {
        // else if attribute is in merge variable
        obj[`field-${header}`] = { value: header, label: header };
        obj[`type-${header}`] = MERGE_VARIABLES_DATA_TYPES_OBJECT[mergeVariables[header].type];
      }
      return obj;
    }, {});
  });

const getErrorMessage = (type) => {
  return type === "upload"
    ? "<span>Data imports require an <b>email</b> and/or <b>phone_number</b> attribute</span>"
    : "<span>Email and/or phone number are required</span>";
};

const MapVariable = ({
  auth,
  type,
  online,
  settings,
  callback,
  attributes,
  withPreview,
  loadingSettings,
  getMergeVariables
}) => {
  const headers = useRef([]);
  const initialValues = useRef();
  const mergeVariables = useRef({});
  const getHeaders = useRef(makeGetIds());
  const errorMessage = useRef(getErrorMessage(type));

  const [loading, setLoading] = useState(true);
  const [fieldOptions, setFieldOptions] = useState([]);
  const getInitialValues = useRef(makeGetInitialValues());
  const requiredAttr = useRef(Object.keys(REQUIRED_ATTRS)[0]);

  const baseUrl = useMemo(() => {
    if (!auth.organization?.id) return "";

    return getPath("mergeVariablesPath", {
      organization_id: auth.organization.id
    }).route;
  }, [auth?.organization.id]);

  const { data } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetcher: getMergeVariables,
    params: mergeVariablesParams
  });

  const onFieldChange = useCallback(
    (value, prevVal, form, header) => {
      if (value) {
        form.change(`type-${header}`, MERGE_VARIABLES_DATA_TYPES_OBJECT[mergeVariables.current[value.value].type]);
      } else {
        form.change(`type-${header}`, MERGE_VARIABLES_DATA_TYPES_OBJECT.String);
      }

      const newFieldOptions = [...fieldOptions];

      if (isPresent(prevVal)) newFieldOptions[mergeVariables.current[prevVal.value].index].isDisabled = false;
      if (isPresent(value)) newFieldOptions[mergeVariables.current[value.value].index].isDisabled = true;

      setFieldOptions(newFieldOptions);
    },
    [fieldOptions]
  );

  const onEnableChange = useCallback((value, form, header) => {
    if (!value) form.change(`field-${header}`, null);
  }, []);

  const validate = useCallback((values) => {
    const errors = {};
    headers.current.some((header) => {
      // Either user selects required attr from Alto Field dropdown or user leaves blank if Field name is already a required attr
      if (
        values[`enable-${header}`] &&
        ((values[`field-${header}`] && REQUIRED_ATTRS[values[`field-${header}`].value]) ||
          (REQUIRED_ATTRS[header] && !values[`field-${header}`]))
      ) {
        delete errors[requiredAttr.current];
        return true;
      }

      errors[requiredAttr.current] = errorMessage.current;
      return false;
    });

    return errors;
  }, []);

  useEffect(() => {
    if (data?.data?.data && !loadingSettings) {
      const newFieldOptions = [];
      mergeVariables.current = Object.values(data.data.data).reduce((obj, variable, index) => {
        newFieldOptions.push({
          value: variable.attributes.data_key_name,
          label: variable.attributes.data_key_name
        });
        // Track the index of all field options so it is easy to modify fieldOptions
        obj[variable.attributes.data_key_name] = {
          index,
          type: variable.attributes.data_type
        };
        return obj;
      }, {});
      setLoading(false);
      setFieldOptions(newFieldOptions); // options should always exist
    }
  }, [auth.member?.id, data?.data?.data, loadingSettings]);

  // rebuild data
  headers.current = getHeaders.current(attributes);
  initialValues.current = getInitialValues.current(headers.current, settings, mergeVariables.current);

  return type === "upload" ? (
    <Upload
      auth={auth}
      loading={loading}
      validate={validate}
      callback={callback}
      attributes={attributes}
      headers={headers.current}
      withPreview={withPreview}
      fieldOptions={fieldOptions}
      onFieldChange={onFieldChange}
      onEnableChange={onEnableChange}
      requiredAttr={requiredAttr.current}
      initialValues={initialValues.current}
      mergeVariables={mergeVariables.current}
    />
  ) : (
    <Widget
      auth={auth}
      loading={loading}
      validate={validate}
      callback={callback}
      headers={headers.current}
      withPreview={withPreview}
      fieldOptions={fieldOptions}
      onFieldChange={onFieldChange}
      onEnableChange={onEnableChange}
      requiredAttr={requiredAttr.current}
      initialValues={initialValues.current}
      mergeVariables={mergeVariables.current}
    />
  );
};

MapVariable.defaultProps = {
  withPreview: false
};

MapVariable.propTypes = {
  withPreview: PropTypes.bool,
  type: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
  callback: PropTypes.func.isRequired,
  loadingSettings: PropTypes.bool.isRequired,
  getMergeVariables: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  settings: PropTypes.instanceOf(Object).isRequired,
  attributes: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getMergeVariables })(MapVariable);
