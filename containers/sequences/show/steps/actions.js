import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useCallback } from "react";

import { doNothing } from "../../../../lib/object";
import DistroModal from "../../../../components/modal";
import { getModelName } from "../../../../config/modelMap";
import SendTestModal from "../../../common/sendTestModal/index";
import Dropdown from "../../../../components/dropdowns/dropdown";
import updatePrompt from "../../../../actions/prompt/updatePrompt";
import sendTestSmsCampaign from "../../../../actions/smsCampaigns/sendTestSmsCampaign";
import sendTestEmailCampaign from "../../../../actions/emailCampaigns/sendTestEmailCampaign";

const SequenceItemActions = ({
  busy,
  auth,
  online,
  updatePrompt,
  sequenceItem,
  onOpenSlideout,
  onUpdateStatus,
  sendTestSmsCampaign,
  sendTestEmailCampaign
}) => {
  const {
    attributes: { status, itemable_type, itemable_id }
  } = sequenceItem;

  const itemableType = getModelName(itemable_type).split("_")[0];

  const [showSendTestModal, setShowSendTestModal] = useState(false);

  const toggleShowSendTestModal = () => setShowSendTestModal(!showSendTestModal);

  const sendTestMessage = (values) => {
    const data = {
      id: itemable_id,
      number_id: values.number_id,
      email_inbox_assignable_id: values.email_inbox_assignable_id
    };
    data.channels = (values.emails || values.phone_numbers).map((item) => item.name);

    const sendAction = itemableType === "sms" ? sendTestSmsCampaign : sendTestEmailCampaign;
    return sendAction(data).then(toggleShowSendTestModal).catch(doNothing);
  };

  const renderSendTestModal = () => {
    return (
      <DistroModal
        open={showSendTestModal}
        closeModal={toggleShowSendTestModal}
        modalClass="create-folder-modal relay-modal"
      >
        <SendTestModal
          auth={auth}
          online={online}
          type={itemableType}
          onClose={toggleShowSendTestModal}
          sendTestMessage={sendTestMessage}
        />
      </DistroModal>
    );
  };

  const onClickEdit = useCallback(
    (stage) => {
      return onUpdateStatus("disabled")
        .then(() => {
          onOpenSlideout(stage);
          updatePrompt({ open: false });
        })
        .catch();
    },
    [updatePrompt, onOpenSlideout, onUpdateStatus]
  );

  const promptOnClickEdit = useCallback(
    (stage) => {
      updatePrompt({
        open: true,
        declineText: "Cancel",
        confirmText: "Continue",
        callback: () => onClickEdit(stage),
        disableWith: online ? undefined : "Continue",
        headerText: `Edit ${sequenceItem.attributes.title}`,
        message: "This step will be disabled so you can edit. You should enable it when you are done editing."
      });
    },
    [updatePrompt, online, sequenceItem.attributes.title, onClickEdit]
  );

  return (
    <>
      {renderSendTestModal()}
      <div className="level-left">
        <div className="level-item">
          <div className="dropdown">
            <Dropdown
              Trigger={({ onClick }) => (
                <button
                  type="button"
                  onClick={onClick}
                  aria-haspopup="true"
                  aria-controls="dropdown-menu3"
                  className="button is-small is-outlined is-rounded dropdown-trigger"
                >
                  <span>Actions</span>
                  <span className="icon is-small">
                    <i className="fas fa-angle-down" aria-hidden="true" />
                  </span>
                </button>
              )}
              Child={({ closeDropdown }) => (
                <div className="dropdown-content">
                  {status !== "draft" && !busy && (
                    <a
                      disabled={busy}
                      onClick={() => {
                        promptOnClickEdit(2);
                        closeDropdown();
                      }}
                      className="dropdown-item"
                    >
                      Edit variant
                    </a>
                  )}
                  {!busy && (
                    <a
                      disabled={busy}
                      className="dropdown-item"
                      onClick={() => {
                        promptOnClickEdit();
                        closeDropdown();
                      }}
                    >
                      Edit step
                    </a>
                  )}
                  {status !== "draft" && itemableType !== "call" && (
                    <a disabled={busy} className="dropdown-item" onClick={toggleShowSendTestModal}>
                      Send test
                    </a>
                  )}
                  <a disabled={busy} className="dropdown-item">
                    Delete step
                  </a>
                </div>
              )}
              contentWrapperClassName="dropdown-menu campaign-step-action is-opened"
            />
          </div>
        </div>
      </div>
    </>
  );
};

SequenceItemActions.propTypes = {
  busy: PropTypes.bool.isRequired,
  online: PropTypes.bool.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  onOpenSlideout: PropTypes.func.isRequired,
  onUpdateStatus: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  sendTestSmsCampaign: PropTypes.func.isRequired,
  sendTestEmailCampaign: PropTypes.func.isRequired,
  sequenceItem: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updatePrompt, sendTestSmsCampaign, sendTestEmailCampaign })(SequenceItemActions);
