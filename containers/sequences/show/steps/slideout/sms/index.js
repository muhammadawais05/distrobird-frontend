import PropTypes from "prop-types";
import { Fragment, useState, useMemo, useCallback } from "react";

import Details from "./details";
import Messages from "./messages";
import AssignNumbers from "./assignNumbers";
import Image from "../../../../../../components/image";
import rightImage from "../../../../../../public/images/right.png";

const stages = [Details, AssignNumbers, Messages];
const titles = ["Configuration", "Number & routing", "Message"];

const SmsSlideout = ({
  auth,
  step,
  stage,
  online,
  campaign,
  sequence,
  templates,
  sequenceItem,
  closeSlideOut,
  updateStepsData,
  campaignTemplates
}) => {
  const [currentStage, setCurrentStage] = useState(stage || 0);

  const nextStage = useCallback(() => setCurrentStage(currentStage + 1), [currentStage]);

  const previousStage = useCallback(() => setCurrentStage(currentStage - 1), [currentStage]);

  const renderSections = () =>
    titles.map((title, index) => (
      <Fragment key={title}>
        <div className="section-title-group">
          <div className={`checkmark${currentStage > index ? "done" : ""}`}>
            {" "}
            <i className="fas fa-check fa-sm" />{" "}
          </div>
          <div className={currentStage === index ? "active" : ""}>{title}</div>
        </div>
        {titles.length - 1 !== index && (
          <div className="seperator-wrapper">
            {" "}
            <Image width={12} className="seperator " alt="nav seperator icon" src={rightImage} />{" "}
          </div>
        )}
      </Fragment>
    ));

  // NOTE: Could be cleaner/clearer to build per stage name instead of index
  const props = useMemo(() => {
    const data = {};
    if (currentStage > 0) data.previousStage = previousStage;
    if (currentStage === 0) {
      data.step = step;
      data.sequenceItem = sequenceItem;
    }
    if (currentStage < stages.length - 1) {
      data.nextStage = nextStage;
      data.sequence = sequence;
    }
    if (currentStage === 2) {
      data.templates = templates;
      data.closeSlideOut = closeSlideOut;
      data.campaignTemplates = campaignTemplates;
    }
    return data;
  }, [
    step,
    sequence,
    nextStage,
    templates,
    currentStage,
    sequenceItem,
    previousStage,
    closeSlideOut,
    campaignTemplates
  ]);

  const Stage = stages[currentStage];

  return (
    <article className="campaign-details form-section is-active">
      <section className="form-section-nav">{renderSections()}</section>
      <Stage auth={auth} online={online} campaign={campaign} updateStepsData={updateStepsData} {...props} />
    </article>
  );
};

SmsSlideout.defaultProps = {
  step: undefined,
  stage: undefined,
  campaign: undefined,
  templates: undefined,
  sequenceItem: undefined,
  campaignTemplates: undefined
};

SmsSlideout.propTypes = {
  step: PropTypes.number,
  stage: PropTypes.number,
  online: PropTypes.bool.isRequired,
  campaign: PropTypes.instanceOf(Object),
  templates: PropTypes.instanceOf(Object),
  closeSlideOut: PropTypes.func.isRequired,
  updateStepsData: PropTypes.func.isRequired,
  sequenceItem: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  campaignTemplates: PropTypes.instanceOf(Object),
  sequence: PropTypes.instanceOf(Object).isRequired
};

export default SmsSlideout;
