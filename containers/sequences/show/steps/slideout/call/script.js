import PropTypes from "prop-types";
import { connect } from "react-redux";
import arrayMutators from "final-form-arrays";
import { Form, Field } from "react-final-form";
import { FieldArray } from "react-final-form-arrays";
import { useRef, useState, useCallback } from "react";

import Footer from "../sections/footer";
import Template from "../sections/templates";
import Image from "../../../../../../components/image";
import { FORM_WITH_VALUES } from "../../../../../../config/form";
import { checkMemberCan } from "../../../../../common/can/member";
import CustomFormFields from "../../../../../../components/customFormFields";
import tooltipIconImage from "../../../../../../public/images/tooltip-icon.svg";
import CheckboxSlider from "../../../../../../components/inputs/checkboxSlider";
import { parse422Errors, dispatchOtherReplay } from "../../../../../../lib/object";
import { ADD_CAMPAIGN_PLAYBOOK } from "../../../../../../config/ability/constants";
import icons8BuyUpgradeImage from "../../../../../../public/images/icons8-buy-upgrade.svg";
import updateCallCampaign from "../../../../../../actions/callCampaigns/updateCallCampaign";
import FeatureUpgradeTrigger1 from "../../../../../../components/payment/featureUpgradeTrigger1";
import { callScriptValues, callScriptInitialValues } from "../../../../../../lib/resourceUtil/campaign";
import useCampaignTemplatePermission from "../../../../../../components/hooks/sequences/useCampaignTemplatePermission";

const PLAYBOOK_ACTIONS = [ADD_CAMPAIGN_PLAYBOOK];

const CallScript = ({
  auth,
  online,
  campaign,
  templates,
  previousStage,
  closeSlideOut,
  updateStepsData,
  campaignTemplates,
  updateCallCampaign
}) => {
  const initialValues = useRef(callScriptInitialValues(campaign, campaignTemplates));

  const [error, setError] = useState(null);
  const [allEditorsValid, setAllEditorsValid] = useState([]);

  const canAddPlaybook = checkMemberCan({ auth, actions: PLAYBOOK_ACTIONS });

  const renderUpgradeTrigger = useCallback(
    () => (
      <div className="upgrade-container">
        <Image src={icons8BuyUpgradeImage} alt="" />
        <FeatureUpgradeTrigger1
          permissionValue
          productKey="voice"
          featureKey="campaign_playbooks"
          title="Upgrade to add playbook"
          permissionKey="campaign_playbook_allowed"
        />
      </div>
    ),
    []
  );

  const onSubmit = (values) => {
    if (!online) return undefined;

    dispatchOtherReplay(onSubmit, values);

    const payload = callScriptValues(values, campaign);
    payload.type = "for_campaign_templates";
    return updateCallCampaign(payload)
      .then((res) => {
        updateStepsData(res);
        closeSlideOut();
      })
      .catch((err) => parse422Errors(err, setError));
  };

  const validate = (values) => {
    const errors = {};
    if (values.has_playbook && !values.playbook_fields?.length) errors.playbook_fields = " ";
    return errors;
  };

  const { canAddVariant, renderVariantUpgradeTrigger } = useCampaignTemplatePermission({ auth });

  const templatesLabelContent = (
    <>
      <div className="label-text">Call script</div>
      <div className="tooltip-group ">
        <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
        <div className="tooltip-content">
          Keep your team’s voice consistent with a call script.
          <div className="tooltip-content-ext" />
        </div>
      </div>
    </>
  );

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
                        editorType="calls"
                        fieldIndex={index}
                        template={template}
                        campaign={campaign}
                        remove={fields.remove}
                        resourceKey="call_campaign"
                        updateStepsData={updateStepsData}
                        allEditorsValid={allEditorsValid}
                        campaignTemplate={campaignTemplate}
                        key={campaignTemplate?.id || field}
                        setAllEditorsValid={setAllEditorsValid}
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
            <hr className="settings-divider" />
            <div className="input-group">
              <label className="input-label upgrade-dropdown">
                <div className="toggle-block">
                  <Field
                    className="check"
                    name="has_playbook"
                    disabled={!canAddPlaybook}
                    component={CheckboxSlider}
                    renderLabel={(onClick) => (
                      <label onClick={onClick} className="toggle-text">
                        Playbook
                      </label>
                    )}
                  />
                </div>
                <div className="tooltip-group ">
                  <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                  <div className="tooltip-content">
                    Use playbooks to guide the conversation between Reps and contacts, and collect vital information for
                    lead qualification, or support.
                    <div className="tooltip-content-ext" />
                  </div>
                </div>
                {!canAddPlaybook && renderUpgradeTrigger()}
              </label>
            </div>
            {values.has_playbook ? (
              <CustomFormFields
                form={form}
                editTitle="Playbook field"
                fieldName="playbook_fields"
                addbuttonText="+ Add playbook field"
              />
            ) : (
              ""
            )}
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

CallScript.defaultProps = {
  templates: undefined,
  campaignTemplates: undefined
};

CallScript.propTypes = {
  online: PropTypes.bool.isRequired,
  templates: PropTypes.instanceOf(Object),
  previousStage: PropTypes.func.isRequired,
  closeSlideOut: PropTypes.func.isRequired,
  updateStepsData: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateCallCampaign: PropTypes.func.isRequired,
  campaignTemplates: PropTypes.instanceOf(Object),
  campaign: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updateCallCampaign })(CallScript);
