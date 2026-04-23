import PropTypes from "prop-types";
import { useMemo, useState, useCallback } from "react";

import StepDay from "./stepDay";
import AddRule from "./rules/addRule";
import SequenceItemStats from "./stats";
import SequenceItemFooter from "./footer";
import ExistingRule from "./rules/existingRule";
import { getModelName } from "../../../../config/modelMap";
import { alphabetCounter, capitalize } from "../../../../lib/object";
import { itemableTypes } from "../../../../lib/resourceUtil/campaign";

const SequenceItemRow = ({
  day,
  step,
  auth,
  delay,
  rules,
  online,
  sequence,
  lastStep,
  campaign,
  templates,
  updatePrompt,
  openSlideOut,
  sequenceItem,
  updateStepsData,
  campaignTemplates
}) => {
  const modelName = getModelName(sequenceItem.attributes.itemable_type);

  const [busy, setBusy] = useState(false);

  const onOpenSlideout = useCallback(
    (stage) => {
      openSlideOut(itemableTypes[modelName.split("_")[0]], step, sequenceItem.id, stage);
    },
    [openSlideOut, modelName, step, sequenceItem.id]
  );

  const getSubject = (campaignTemplate) => {
    if (modelName === "email_campaign") {
      const templatey = campaignTemplate.attributes.template_id
        ? templates[campaignTemplate.attributes.template_id]
        : campaignTemplate;
      return `Subject: ${templatey.attributes.plain_subject || templatey.attributes.subject || ""}`;
    }
    if (modelName === "sms_campaign") {
      return `SMS Message`;
    }
    return `${campaign.attributes.run_mode === "auto" ? "Automated" : "Manual"} Call`;
  };

  const getBody = (campaignTemplate) => {
    const templatey = campaignTemplate.attributes.template_id
      ? templates[campaignTemplate.attributes.template_id]
      : campaignTemplate;
    return templatey.attributes.snippet;
  };

  const ruleIds = useMemo(() => {
    return sequenceItem.attributes.rule_ids.reverse();
  }, [sequenceItem.attributes.rule_ids]);

  return (
    <>
      <StepDay day={day} step={step} />
      <div className="campaign-block">
        {campaign.attributes.campaign_template_ids.map((ctid, index) => {
          const campaignTemplate = campaignTemplates[ctid];
          return (
            <div key={ctid} className="campaign-body campaign-step">
              <div className="level">
                <div className="level-left">
                  <div className="level-item variant-label-wrapper">
                    <span className="variant-label main">{alphabetCounter(index + 1)}</span>
                  </div>
                  <div className="level-item campaign-message-wrapper">
                    <h6 className="campaign-subject">{getSubject(campaignTemplate)}</h6>
                    <p className="campaign-message-preview">{getBody(campaignTemplate)}</p>
                  </div>
                </div>

                <div className="level-right">
                  <div className="level-item">
                    <span className="send-type-label">{capitalize(campaign.attributes.run_mode)} send</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        <SequenceItemStats campaign={campaign} sequenceItem={sequenceItem} />
        <SequenceItemFooter
          busy={busy}
          auth={auth}
          online={online}
          setBusy={setBusy}
          updatePrompt={updatePrompt}
          sequenceItem={sequenceItem}
          onOpenSlideout={onOpenSlideout}
          updateStepsData={updateStepsData}
        />
      </div>
      {ruleIds.map((ruleId) => {
        return (
          <ExistingRule
            auth={auth}
            busy={busy}
            key={ruleId}
            online={online}
            setBusy={setBusy}
            rule={rules[ruleId]}
            sequenceItem={sequenceItem}
            updateStepsData={updateStepsData}
          />
        );
      })}
      <AddRule
        auth={auth}
        delay={delay}
        online={online}
        sequence={sequence}
        lastStep={lastStep}
        rulesCount={ruleIds.length}
        sequenceItem={sequenceItem}
        updateStepsData={updateStepsData}
      />
    </>
  );
};

SequenceItemRow.defaultProps = {
  delay: null,
  rules: undefined,
  templates: undefined
};

SequenceItemRow.propTypes = {
  delay: PropTypes.number,
  day: PropTypes.number.isRequired,
  online: PropTypes.bool.isRequired,
  step: PropTypes.number.isRequired,
  lastStep: PropTypes.bool.isRequired,
  rules: PropTypes.instanceOf(Object),
  updatePrompt: PropTypes.func.isRequired,
  templates: PropTypes.instanceOf(Object),
  openSlideOut: PropTypes.func.isRequired,
  updateStepsData: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired,
  campaign: PropTypes.instanceOf(Object).isRequired,
  sequenceItem: PropTypes.instanceOf(Object).isRequired,
  campaignTemplates: PropTypes.instanceOf(Object).isRequired
};

export default SequenceItemRow;
