import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import arrayMutators from "final-form-arrays";
import { useRef, useState } from "react";
import { FieldArray } from "react-final-form-arrays";

import Footer from "../sections/footer";
import Template from "../sections/templates";
import { FORM_WITH_VALUES } from "../../../../../../config/form";
import destroyFile from "../../../../../../actions/smsCampaigns/destroyFile";
import { messagesInitialValues } from "../../../../../../lib/resourceUtil/campaign";
import updateSmsCampaign from "../../../../../../actions/smsCampaigns/updateSmsCampaign";
import { getPlainText, parse422Errors, dispatchOtherReplay } from "../../../../../../lib/object";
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
  updateSmsCampaign
}) => {
  const initialValues = useRef(messagesInitialValues(campaign, campaignTemplates));

  const [error, setError] = useState(null);
  const [allEditorsValid, setAllEditorsValid] = useState([]);

  const onSubmit = (values) => {
    if (!online) return undefined;

    dispatchOtherReplay(onSubmit, values);

    return updateSmsCampaign({
      id: campaign.id,
      type: "for_campaign_templates",
      templates: values.templates.map(({ files, id, template_id, body }) => {
        const data = { body };
        if (id) data.id = id;
        if (template_id) {
          data.template_id = template_id;
        } else {
          data.plain_body = getPlainText(body);
          data.blob_ids = files.map((file) => file.blob_id);
        }
        return data;
      })
    })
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

  const templatesLabelContent = <div className="label-text">SMS message</div>;

  const { canAddVariant, renderVariantUpgradeTrigger } = useCampaignTemplatePermission({ auth });

  return (
    <Form
      onSubmit={onSubmit}
      validate={validate}
      mutators={{ ...arrayMutators }}
      subscription={FORM_WITH_VALUES}
      initialValues={initialValues.current}
      render={({ form, errors, values, submitting, handleSubmit, hasValidationErrors }) => (
        <form className="inner" noValidate="" onSubmit={handleSubmit}>
          {error && <p className="error-toast">{error?.detail}</p>}
          <section className="form-body">
            <FieldArray name="templates">
              {({ fields }) => (
                <>
                  {fields.length === 0 && (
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
                        editorType="sms"
                        fieldIndex={index}
                        template={template}
                        campaign={campaign}
                        remove={fields.remove}
                        destroyFile={destroyFile}
                        resourceKey="sms_campaign"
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
          </section>

          <Footer
            nextText="Save"
            previousStage={previousStage}
            disabled={submitting || !online || hasValidationErrors || allEditorsValid.some((val) => !val)}
          />
        </form>
      )}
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
  updateSmsCampaign: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  campaignTemplates: PropTypes.instanceOf(Object),
  campaign: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { destroyFile, updateSmsCampaign })(Messages);
