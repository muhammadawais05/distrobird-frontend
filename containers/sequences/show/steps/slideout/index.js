import PropTypes from "prop-types";
import { useMemo } from "react";

import SmsSlideout from "./sms";
import CallSlideout from "./call";
import EmailSlideout from "./email";

const getSlideoutComponent = (type) => {
  switch (type) {
    case "Call":
      return CallSlideout;
    case "SMS":
      return SmsSlideout;
    case "Email":
      return EmailSlideout;
    default:
      return "";
  }
};

const CampaignSlideout = ({
  auth,
  data,
  step,
  stage,
  online,
  sequence,
  closeSlideOut,
  sequenceItemId,
  updateStepsData,
  sequenceItemType
}) => {
  const SlideoutComponent = getSlideoutComponent(sequenceItemType);

  // TODO WE SHOULD BUILD A PROPS LIST from data HERE based on type.. SHOULDNT SEND EVERY PROP DOWN
  const props = useMemo(() => {
    const dataProps = {};
    if (sequenceItemId) {
      dataProps.sequenceItem = data.sequence_item[sequenceItemId];
      dataProps.campaign =
        data[`${sequenceItemType.toLowerCase()}_campaign`][dataProps.sequenceItem.attributes.itemable_id];

      dataProps.templates = data.template;
      dataProps.campaignTemplates = data.campaign_template;
    }

    return dataProps;
  }, [sequenceItemId, data, sequenceItemType]);

  return (
    <>
      <header className="slideout-header level">
        <div className="level-left">
          <div className="level-item tasks-title">{sequenceItemType} Step</div>
        </div>
        <div className="level-right header-action">
          <div className="close-button" onClick={closeSlideOut} />
        </div>
      </header>
      <SlideoutComponent
        step={step}
        auth={auth}
        stage={stage}
        online={online}
        sequence={sequence}
        closeSlideOut={closeSlideOut}
        updateStepsData={updateStepsData}
        {...props}
      />
    </>
  );
};

CampaignSlideout.defaultProps = {
  data: undefined,
  step: undefined,
  stage: undefined,
  sequenceItemId: undefined
};

CampaignSlideout.propTypes = {
  step: PropTypes.number,
  stage: PropTypes.number,
  sequenceItemId: PropTypes.string,
  online: PropTypes.bool.isRequired,
  data: PropTypes.instanceOf(Object),
  closeSlideOut: PropTypes.func.isRequired,
  updateStepsData: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  sequenceItemType: PropTypes.string.isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired
};

export default CampaignSlideout;
