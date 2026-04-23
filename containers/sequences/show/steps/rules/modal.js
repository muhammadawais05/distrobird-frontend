import PropTypes from "prop-types";
import { useMemo, useState } from "react";

import getModel from "../../../../../config/modelMap";
import DistroModal from "../../../../../components/modal";
import CreateEditModal from "../../../../workflows/createEditModal";

const RuleModal = ({
  auth,
  rule,
  blobs,
  online,
  loading,
  canEdit,
  ruleData,
  openModal,
  afterSave,
  mutateRule,
  closeModal,
  sequenceItem,
  initialRules
}) => {
  const [resourceEventParams] = useState(() => {
    const campaignType = sequenceItem.attributes.sequence_item_type;
    let data = {};
    if (campaignType === "sms") {
      data = { name: "Message is received", group_name: "SMS" };
    } else if (campaignType === "email") {
      data = { name: "Message is received", group_name: "Emails" };
    } else if (campaignType === "calls") {
      data = { name: "Call is made", group_name: "Calls" };
    }
    return data;
  });

  const params = useMemo(() => {
    if (rule?.id) return {};

    return {
      rule_resourceable_id: sequenceItem.id,
      rule_resourceable_type: getModel("sequence_item")
    };
  }, [sequenceItem.id, rule?.id]);

  return (
    <DistroModal open={openModal} closeModal={closeModal} modalClass="create-rule-modal relay-modal">
      <CreateEditModal
        auth={auth}
        rule={rule}
        blobs={blobs}
        params={params}
        online={online}
        loading={loading}
        canEdit={canEdit}
        ruleData={ruleData}
        showRunMode={false}
        afterSave={afterSave}
        mutateRule={mutateRule}
        closeModal={closeModal}
        initialRules={initialRules}
        resourceEventParams={resourceEventParams}
      />
    </DistroModal>
  );
};

RuleModal.defaultProps = {
  loading: false,
  rule: undefined,
  blobs: undefined,
  ruleData: undefined,
  initialRules: undefined
};

RuleModal.propTypes = {
  loading: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.bool.isRequired,
  rule: PropTypes.instanceOf(Object),
  blobs: PropTypes.instanceOf(Object),
  openModal: PropTypes.bool.isRequired,
  afterSave: PropTypes.func.isRequired,
  mutateRule: PropTypes.func.isRequired,
  ruleData: PropTypes.instanceOf(Object),
  closeModal: PropTypes.func.isRequired,
  initialRules: PropTypes.instanceOf(Array),
  auth: PropTypes.instanceOf(Object).isRequired,
  sequenceItem: PropTypes.instanceOf(Object).isRequired
};

export default RuleModal;
