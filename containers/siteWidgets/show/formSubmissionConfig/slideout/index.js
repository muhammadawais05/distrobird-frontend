import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import arrayMutators from "final-form-arrays";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import getPath from "../../../../../config/url";
import FormSubmissionFormBody from "./formsBody";
import FormSubmissionConfigHeader from "./header";
import FormSubmissionFormFooter from "./formsFooter";
import { FORM_WITH_DIRTY_VALUES } from "../../../../../config/form";
import { useWithSWR } from "../../../../../components/swr/withSWR";
import { valuesToHeaders } from "../../../../../lib/resourceUtil/people";
import asyncValidate from "../../../../../actions/utilities/asyncValidate";
import AsyncValidateTextInput from "../../../../../components/fields/asyncTextInput";
import { parse422Errors, dispatchOtherReplay, clickableUrl } from "../../../../../lib/object";
import getFormSubmissionForms from "../../../../../actions/formSubmissionForms/getFormSubmissionForms";
import updateFormSubmissionForms from "../../../../../actions/formSubmissionForms/updateFormSubmissionForms";
import createFormSubmissionConfig from "../../../../../actions/formSubmissionConfigs/createFormSubmissionConfig";
import updateFormSubmissionConfig from "../../../../../actions/formSubmissionConfigs/updateFormSubmissionConfig";
import setSiteWidgetFormSubmissionData from "../../../../../actions/formSubmissions/setSiteWidgetFormSubmissionData";

const FormSubmissionConfigSlideout = ({
  auth,
  online,
  pubNub,
  config,
  afterCreate,
  siteWidgetId,
  closeSlideOut,
  siteWidgetUrl,
  asyncValidate,
  getFormSubmissionForms,
  siteWidgetFormSubmission,
  updateFormSubmissionForms,
  createFormSubmissionConfig,
  updateFormSubmissionConfig,
  handleDeleteFormSubmissionForm,
  setSiteWidgetFormSubmissionData
}) => {
  const finalForm = useRef();
  const mergeVariableValues = useRef({});
  const mapVariableAttributes = useRef({});
  const formSubmissionFormsParams = useRef({});

  const [error, setError] = useState(null);
  const [invalid, setInvalid] = useState({});
  const [loading, setLoading] = useState(false);
  const [isAsyncValidatingPageUrlPath, setIsAsyncValidatingPageUrlPath] = useState(false);

  const baseUrl = useMemo(() => {
    return getPath("formSubmissionFormsPath", {
      organization_id: auth.organization.id
    }).as;
  }, [auth.organization.id]);

  const fetchOn = useCallback(() => {
    if (config && auth.organization) return true;

    throw new Error("incomplete parameters");
  }, [auth.organization, config]);

  const { data, mutateData } = useWithSWR({
    auth,
    online,
    baseUrl,
    fetchOn,
    fetcher: getFormSubmissionForms,
    params: formSubmissionFormsParams.current
  });

  useEffect(() => {
    if (Object.keys(siteWidgetFormSubmission).length) {
      const { form_submission_form } = siteWidgetFormSubmission;
      if (mutateData) mutateData({ form_submission_form });
      afterCreate(siteWidgetFormSubmission);
      setSiteWidgetFormSubmissionData();
    }
  }, [afterCreate, siteWidgetFormSubmission, setSiteWidgetFormSubmissionData, mutateData]);

  useEffect(() => {
    const channelName = config?.attributes?.channel_name;
    if (channelName) pubNub.subscribe({ channels: [channelName] });

    return () => {
      if (channelName) pubNub.unsubscribe({ channels: [channelName] });
    };
  }, [config, pubNub]);

  useEffect(() => {
    if (config) {
      formSubmissionFormsParams.current = {
        form_submission_config_id: config.id
      };
    }
  }, [config]);

  const updateConfigForms = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(updateConfigForms, values);

      return updateFormSubmissionForms(values)
        .then(() => {
          closeSlideOut();
        })
        .catch((err) => parse422Errors(err, setError));
    },
    [closeSlideOut, online, updateFormSubmissionForms]
  );

  const onSubmitConfigForms = useCallback(
    (values) => {
      const params = {
        forms: [],
        site_widget_id: siteWidgetId
      };
      const mergeVariableValuesArray = Object.values(mergeVariableValues.current);
      const mapVariableAttributesArray = Object.values(mapVariableAttributes.current);

      values.forms.forEach((form, index) => {
        params.forms.push({
          ...form,
          merge_variable: valuesToHeaders(mergeVariableValuesArray[index], mapVariableAttributesArray[index])
        });
      });

      return updateConfigForms(params).catch();
    },
    [siteWidgetId, updateConfigForms]
  );

  const validateConfigPageUrlPath = useCallback(
    (event, onAsyncValidation) => {
      const pageUrlPath = event.target.value.trim();
      if (pageUrlPath && pageUrlPath === config?.attributes?.page_url_path) return;

      if (!online) {
        onAsyncValidation({
          asyncValidating: true,
          asyncErrorMessage: "Can't validate page url path when offline"
        });
        return;
      }

      onAsyncValidation({ asyncValidating: true });

      const params = { page_url_path: pageUrlPath, site_widget_id: siteWidgetId };
      if (config) params.id = config.id;
      const url = getPath("validateConfigPageUrlPath", {
        organization_id: auth.organization.id
      }).as;

      asyncValidate(url, params).then((response) => {
        if (response.valid) {
          onAsyncValidation({ asyncValidating: false });
        } else {
          onAsyncValidation({
            asyncValidating: true,
            asyncErrorMessage: "Page url path has already been taken"
          });
        }
      });
    },
    [asyncValidate, auth.organization.id, config, online, siteWidgetId]
  );

  const toggleIsAsyncValidatingPageUrlPath = useCallback(
    (validating) => {
      if (validating !== isAsyncValidatingPageUrlPath) {
        setIsAsyncValidatingPageUrlPath(validating);
      }
    },
    [isAsyncValidatingPageUrlPath]
  );

  const createConfig = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(createConfig, values);

      return createFormSubmissionConfig(values)
        .then((response) => {
          afterCreate(response);
        })
        .catch((err) => parse422Errors(err, setError));
    },
    [afterCreate, createFormSubmissionConfig, online]
  );

  const updateConfig = useCallback(
    (values) => {
      if (!online) return undefined;

      dispatchOtherReplay(updateConfig, values);

      return updateFormSubmissionConfig(values)
        .then((response) => {
          afterCreate(response);
        })
        .catch((err) => parse422Errors(err, setError));
    },
    [afterCreate, online, updateFormSubmissionConfig]
  );

  const onSubmitConfig = useCallback(
    (values) => {
      const params = {
        site_widget_id: siteWidgetId,
        page_url_path: values.page_url_path
      };

      return config ? updateConfig({ ...params, id: config.id }) : createConfig(params);
    },
    [config, createConfig, siteWidgetId, updateConfig]
  );

  const initialConfigValues = useMemo(() => {
    const forms = Object.values(data?.form_submission_form || {}).map((form) => form.attributes);

    return {
      forms,
      page_url_path: config?.attributes?.page_url_path || ""
    };
  }, [config?.attributes?.page_url_path, data?.form_submission_form]);

  const cleanedPageUrlPath = useCallback(
    (event) => {
      let pageUrlPath = event.target.value.trim();

      if (pageUrlPath) {
        const isSlash = siteWidgetUrl.slice(-1) === "/";
        const pageUrlPathSlash = pageUrlPath[0] === "/";

        if (!isSlash && !pageUrlPathSlash) {
          pageUrlPath = "/" + pageUrlPath;
        } else if (isSlash && pageUrlPathSlash) {
          pageUrlPath = pageUrlPath.slice(1);
        }
      }
      finalForm.current.change("page_url_path", pageUrlPath);
    },
    [siteWidgetUrl]
  );

  const formSubmissionFormsCount = config?.attributes?.form_submission_forms_count;

  return (
    <>
      <FormSubmissionConfigHeader closeSlideOut={closeSlideOut} />

      {error && <p className="error-toast">{error.detail}</p>}

      <Form
        onSubmit={formSubmissionFormsCount > 0 ? onSubmitConfigForms : onSubmitConfig}
        mutators={{ ...arrayMutators }}
        initialValues={initialConfigValues}
        subscription={FORM_WITH_DIRTY_VALUES}
        render={({ values, dirty, submitting, handleSubmit, form, hasValidationErrors }) => {
          finalForm.current = form;
          const url = `${siteWidgetUrl}${values.page_url_path || ""}`;

          return (
            <article className="form-section is-active">
              <section className="form-body">
                <div className="unlink-template-notification all-round">
                  <div className="unlink-msg-wrapper">
                    <p>
                      Enter the URL with the form you’d like to track, then click the <b>“Run test submission”</b>{" "}
                      button to proceed. This will redirect to the page with the form you would like to track, then do a
                      test submission to verify that distrobird is receiving the data.
                    </p>
                  </div>
                </div>

                <div className="input-group">
                  <label className="input-label" htmlFor="widget-page-url">
                    <div className="label-text">URL path</div>
                  </label>
                  <div className="static-input-group">
                    <div className="static-content left">{siteWidgetUrl}</div>
                    <AsyncValidateTextInput
                      name="page_url_path"
                      id="widget-page-url"
                      placeholder="example-path"
                      onChange={cleanedPageUrlPath}
                      onBlur={validateConfigPageUrlPath}
                      className="input-text static-left"
                      disabled={formSubmissionFormsCount > 0}
                      setAsyncValidatingState={toggleIsAsyncValidatingPageUrlPath}
                    />
                  </div>
                  <div className="input-sub-group slide-down">
                    {(!config?.attributes?.page_url_path || dirty) && !formSubmissionFormsCount ? (
                      <button
                        type="button"
                        onClick={handleSubmit}
                        disabled={
                          !online || !dirty || submitting || hasValidationErrors || isAsyncValidatingPageUrlPath
                        }
                        className="next button is-small is-link"
                      >
                        Save
                      </button>
                    ) : (
                      <div className="input-group">
                        <label className="input-label">
                          <div className="label-text">
                            Visit the URL to do a test submission and the data will appear here
                          </div>
                        </label>
                        <label className="input-label has-spinner inline">
                          <div className="lds-ring">
                            <div />
                            <div />
                            <div />
                            <div />
                          </div>
                          <span>Checking your site for form submission</span>
                        </label>
                        <div className="input-sub-group slide-down">
                          <a
                            target="_blank"
                            href={clickableUrl(url)}
                            rel="noopener noreferrer"
                            className="button is-link is-medium"
                          >
                            Run test submission
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {formSubmissionFormsCount > 0 && (
                  <FormSubmissionFormBody
                    auth={auth}
                    online={online}
                    setInvalid={setInvalid}
                    setLoading={setLoading}
                    siteWidgetUrl={siteWidgetUrl}
                    pageUrlPath={config.attributes.page_url_path}
                    mergeVariableValues={mergeVariableValues.current}
                    totalPageForms={config.attributes.page_forms_count}
                    mapVariableAttributes={mapVariableAttributes.current}
                    handleDeleteFormSubmissionForm={handleDeleteFormSubmissionForm}
                  />
                )}
              </section>
              {formSubmissionFormsCount > 0 && (
                <FormSubmissionFormFooter
                  handleSubmit={handleSubmit}
                  disabled={
                    loading || !online || submitting || hasValidationErrors || Object.values(invalid).some((val) => val)
                  }
                />
              )}
            </article>
          );
        }}
      />
    </>
  );
};

FormSubmissionConfigSlideout.defaultProps = {
  config: undefined
};

FormSubmissionConfigSlideout.propTypes = {
  online: PropTypes.bool.isRequired,
  config: PropTypes.instanceOf(Object),
  afterCreate: PropTypes.func.isRequired,
  asyncValidate: PropTypes.func.isRequired,
  closeSlideOut: PropTypes.func.isRequired,
  siteWidgetId: PropTypes.string.isRequired,
  siteWidgetUrl: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  getFormSubmissionForms: PropTypes.func.isRequired,
  updateFormSubmissionForms: PropTypes.func.isRequired,
  pubNub: PropTypes.objectOf(PropTypes.any).isRequired,
  createFormSubmissionConfig: PropTypes.func.isRequired,
  updateFormSubmissionConfig: PropTypes.func.isRequired,
  handleDeleteFormSubmissionForm: PropTypes.func.isRequired,
  setSiteWidgetFormSubmissionData: PropTypes.func.isRequired,
  siteWidgetFormSubmission: PropTypes.objectOf(PropTypes.any).isRequired
};

const mapStateToProps = ({ pubNub, siteWidgetFormSubmission }) => ({
  pubNub: pubNub.pubNub,
  siteWidgetFormSubmission
});

export default connect(mapStateToProps, {
  asyncValidate,
  getFormSubmissionForms,
  updateFormSubmissionForms,
  createFormSubmissionConfig,
  updateFormSubmissionConfig,
  setSiteWidgetFormSubmissionData
})(FormSubmissionConfigSlideout);
