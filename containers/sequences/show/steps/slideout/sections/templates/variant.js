import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState } from "react";

import updatePrompt from "../../../../../../../actions/prompt/updatePrompt";
import destroyCampaignTemplate from "../../../../../../../actions/campaignTemplates/destroyCampaignTemplate";
import { alphabetCounter, dispatchOtherReplay, removeIdsFromObjArray } from "../../../../../../../lib/object";

const Variant = ({
  online,
  remove,
  campaign,
  fieldIndex,
  resourceKey,
  updatePrompt,
  updateStepsData,
  allEditorsValid,
  campaignTemplate,
  setAllEditorsValid,
  destroyCampaignTemplate
}) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const onDeleteComplete = () => {
    remove(fieldIndex);
    setAllEditorsValid(allEditorsValid.filter((_, i) => i !== fieldIndex));
    updatePrompt({ open: false });
  };

  const deleteCampaignTemplate = () => {
    if (campaignTemplate?.id) {
      if (!online || isDeleting) return undefined;

      dispatchOtherReplay(deleteCampaignTemplate);

      setIsDeleting(true);
      return destroyCampaignTemplate(campaignTemplate.id)
        .then(() => {
          onDeleteComplete();
          updateStepsData({
            [resourceKey]: {
              [campaign.id]: removeIdsFromObjArray(
                [parseInt(campaignTemplate.id, 10)],
                "campaign_template_ids",
                campaign
              )
            }
          });
        })
        .finally(() => setIsDeleting(false));
    }
    return onDeleteComplete();
  };

  const onDelete = () => {
    updatePrompt({
      open: true,
      confirmText: "Delete",
      headerText: "Remove Variant",
      callback: deleteCampaignTemplate,
      disableWith: online ? undefined : "Delete",
      message: "This message variant will be removed from this campaign"
    });
  };

  return (
    <span className="label-text-tag">
      Variant {alphabetCounter(fieldIndex + 1)}
      <span className="close-btn" onClick={onDelete} />
    </span>
  );
};

Variant.defaultProps = {
  campaignTemplate: undefined
};

Variant.propTypes = {
  online: PropTypes.bool.isRequired,
  remove: PropTypes.func.isRequired,
  fieldIndex: PropTypes.number.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  resourceKey: PropTypes.string.isRequired,
  updateStepsData: PropTypes.func.isRequired,
  setAllEditorsValid: PropTypes.func.isRequired,
  campaignTemplate: PropTypes.instanceOf(Object),
  campaign: PropTypes.instanceOf(Object).isRequired,
  destroyCampaignTemplate: PropTypes.func.isRequired,
  allEditorsValid: PropTypes.instanceOf(Array).isRequired
};

export default connect(null, { updatePrompt, destroyCampaignTemplate })(Variant);
