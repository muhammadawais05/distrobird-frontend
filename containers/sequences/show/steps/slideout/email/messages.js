import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useState } from "react";
import arrayMutators from "final-form-arrays";
import { Field, Form } from "react-final-form";
import { FieldArray } from "react-final-form-arrays";

import Footer from "../sections/footer";
import Template from "../sections/templates";
import {
  emailTypeOptions,
  signatureTypeOptions,
  emailMessagesInitialValues
} from "../../../../../../lib/resourceUtil/campaign";
import {
  CAMPAIGN_TEMPLATE_DIMENSIONS,
  EMAIL_SIGNATURE_MERGE_VARIABLE_PARAMS
} from "../../../../../../lib/resourceUtil/templates";
import Editor from "../../../../../../components/editor";
import { FORM_WITH_VALUES } from "../../../../../../config/form";
import useAppName from "../../../../../../components/hooks/useAppName";
import RadioInput from "../../../../../../components/inputs/radioInput";
import destroyFile from "../../../../../../actions/emailCampaigns/destroyFile";
import CheckboxSlider from "../../../../../../components/inputs/checkboxSlider";
import updateEmailCampaign from "../../../../../../actions/emailCampaigns/updateEmailCampaign";
import { parse422Errors, dispatchOtherReplay, getPlainText } from "../../../../../../lib/object";
import useCampaignTemplatePermission from "../../../../../../components/hooks/sequences/useCampaignTemplatePermission";

const Messages = ({
  auth,
  online,
  campaign,
  templates,
  destroyFile,
  previousStage,
  closeSlideOut,
  updateStepsData,
  campaignTemplates,
  updateEmailCampaign
}) => {
  const finalForm = useRef();

  const appName = useAppName();

  const initialValues = useRef(emailMessagesInitialValues(campaign, campaignTemplates));

  const [error, setError] = useState(null);
  const [allEditorsValid, setAllEditorsValid] = useState([]);

  const [isSignatureEditorValid, setIsSignatureEditorValid] = useState(true);

  const onSubmit = ({ signature_body, ...values }) => {
    if (!online) return undefined;

    dispatchOtherReplay(onSubmit, { signature_body, ...values });

    const payload = {
      ...values,
      id: campaign.id,
      type: "for_campaign_templates",
      templates: values.templates.map(({ files, id, subject, template_id, body }) => {
        const data = {};
        if (id) data.id = id;
        if (template_id) {
          data.template_id = template_id;
        } else {
          data.body = body;
          data.subject = subject;
          data.plain_subject = getPlainText(subject);
          data.blob_ids = files.map((file) => file.blob_id);
        }
        return data;
      })
    };

    if (values.signature_type === "new_signature") payload.signature_body = signature_body || "";

    return updateEmailCampaign(payload)
      .then((res) => {
        updateStepsData(res);
        closeSlideOut();
      })
      .catch((err) => parse422Errors(err, setError));
  };

  const validate = (values) => {
    const errors = {};
    if (!values.templates?.length) errors.templates = " ";
    return errors;
  };

  const templatesLabelContent = <div className="label-text">Email message</div>;

  const { canAddVariant, renderVariantUpgradeTrigger } = useCampaignTemplatePermission({ auth });

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      mutators={{ ...arrayMutators }}
      subscription={FORM_WITH_VALUES}
      initialValues={initialValues.current}
      render={({ form, errors, values, submitting, handleSubmit, hasValidationErrors }) => {
        finalForm.current = form;
        return (
          <form className="inner" noValidate="" onSubmit={handleSubmit}>
            {error && <p className="error-toast">{error?.detail}</p>}
            <section className="form-body">
              <div className="input-group">
                <label className="input-label" htmlFor="macro-folder">
                  <div className="label-text">Email Type</div>
                </label>
                {emailTypeOptions.map((option) => (
                  <div className="radio-button-group y-axis" key={option.value}>
                    <div className="radio-button-wrapper">
                      <Field
                        type="radio"
                        name="email_type"
                        value={option.value}
                        component={RadioInput}
                        className="radio-button"
                        renderLabel={(onLabelClick) => (
                          <label onClick={onLabelClick} className="radio-button-label">
                            <span>{option.label}</span>
                          </label>
                        )}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <hr className="settings-divider" />
              <FieldArray name="templates">
                {({ fields }) => (
                  <>
                    {fields.length ? (
                      ""
                    ) : (
                      <div className="input-group">
                        <label className="input-label">{templatesLabelContent}</label>
                      </div>
                    )}
                    {fields.map((field, index) => {
                      const campaignTemplate = campaignTemplates?.[campaign.attributes.campaign_template_ids[index]];
                      const template = templates?.[campaignTemplate?.attributes?.template_id];

                      return (
                        <Template
                          auth={auth}
                          form={form}
                          field={field}
                          errors={errors}
                          online={online}
                          fieldIndex={index}
                          editorType="email"
                          template={template}
                          campaign={campaign}
                          remove={fields.remove}
                          destroyFile={destroyFile}
                          resourceKey="email_campaign"
                          updateStepsData={updateStepsData}
                          allEditorsValid={allEditorsValid}
                          campaignTemplate={campaignTemplate}
                          key={campaignTemplate?.id || field}
                          setAllEditorsValid={setAllEditorsValid}
                          newFiles={values?.templates?.[index]?.files}
                          templatesLabelContent={templatesLabelContent}
                        />
                      );
                    })}
                  </>
                )}
              </FieldArray>
              <div className="input-variant-btn">
                <button
                  type="button"
                  className="button is-outlined upgrade-dropdown is-dashed"
                  onClick={() => {
                    if (values.templates.length < 1 || canAddVariant) form.mutators.push("templates", undefined);
                  }}
                >
                  + Add Variant
                  {values.templates.length >= 1 && !canAddVariant && renderVariantUpgradeTrigger()}
                </button>
              </div>
              {/* <hr className="settings-divider" />
              <div className="input-group">
                <label className="input-label" htmlFor="last-phone-number-toggle">
                  <div className="toggle-block is-marginless">
                    <Field
                      className="check"
                      name="include_opt_out"
                      component={CheckboxSlider}
                      labelClassName="toggle-text"
                      label={
                        <span className="">
                          <b>Include opt-out statement</b>
                        </span>
                      }
                    />
                  </div>
                </label>

                <div className="input-sub-group-child">
                  <span className="static-input-text">
                    If you don't want to hear from me again, please{" "}
                    <a>
                      <b>let me know</b>
                    </a>
                    .
                  </span>
                </div>
              </div> */}
              <hr className="settings-divider" />
              <div className="input-group">
                <label className="input-label" htmlFor="campaign-timezone">
                  <span className="label-text">Add a signature</span>
                </label>
                {signatureTypeOptions.map((option) => (
                  <div className="radio-button-group y-axis" key={option.value}>
                    <div className="radio-button-wrapper">
                      <Field
                        type="radio"
                        value={option.value}
                        name="signature_type"
                        component={RadioInput}
                        className="radio-button"
                        renderLabel={(onLabelClick) => (
                          <label onClick={onLabelClick} className="radio-button-label">
                            <span>{option.label}</span>
                          </label>
                        )}
                      />
                    </div>
                  </div>
                ))}
                {values.signature_type === "new_signature" && (
                  <div className="input-sub-group">
                    <div className="input-sub-group-child">
                      <div className="conversation-content-input">
                        <Editor
                          auth={auth}
                          form={form}
                          online={online}
                          editorType="calls"
                          fieldNamePrefix="signature_"
                          setIsValid={setIsSignatureEditorValid}
                          dimensions={CAMPAIGN_TEMPLATE_DIMENSIONS}
                          mergeVariablesParams={EMAIL_SIGNATURE_MERGE_VARIABLE_PARAMS}
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <hr className="settings-divider" />
              <div className="input-group">
                <label className="input-label" htmlFor="sent-via-distrobird">
                  <div className="toggle-block is-marginless">
                    <Field
                      className="check"
                      name="include_brand"
                      component={CheckboxSlider}
                      labelClassName="toggle-text"
                      label={
                        <span className="">
                          <b>Sent via {appName}</b>
                        </span>
                      }
                    />
                  </div>
                </label>

                <div className="input-sub-group-child">
                  <span className="static-input-text">
                    Include Sent via {appName} signature in email messages for free & startup tiers, optional for other
                    tiers.
                  </span>
                </div>
              </div>
            </section>

            <Footer
              nextText="Save"
              submitting={submitting}
              previousStage={previousStage}
              disabled={
                !online ||
                submitting ||
                hasValidationErrors ||
                !isSignatureEditorValid ||
                allEditorsValid.some((val) => !val)
              }
            />
          </form>
        );
      }}
    />
  );
};

Messages.defaultProps = {
  templates: undefined,
  campaignTemplates: undefined
};

Messages.propTypes = {
  online: PropTypes.bool.isRequired,
  destroyFile: PropTypes.func.isRequired,
  templates: PropTypes.instanceOf(Object),
  previousStage: PropTypes.func.isRequired,
  closeSlideOut: PropTypes.func.isRequired,
  updateStepsData: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateEmailCampaign: PropTypes.func.isRequired,
  campaignTemplates: PropTypes.instanceOf(Object),
  campaign: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { destroyFile, updateEmailCampaign })(Messages);
