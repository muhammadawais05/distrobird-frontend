import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useCallback, useEffect, useRef } from "react";

import SmsBox from "./smsBox";
import Actions from "./actions";
import EmailBox from "./emailBox";
import BuyNumbers from "../../../../numbers/buyNumbers";
import DistroModal from "../../../../../components/modal";
import { getModelName } from "../../../../../config/modelMap";

const Footer = ({
  auth,
  online,
  contactable,
  assignables,
  lastContactEventSms,
  setIsActionsBarOpen,
  selectedConversation,
  lastContactEventEmail
}) => {
  const buyModalInitialValues = useRef();

  const [openSmsBox, setOpenSmsBox] = useState(false);
  const [openActions, setOpenActions] = useState(true);

  const [openEmailBox, setOpenEmailBox] = useState(false);
  const [openBuyModal, setOpenBuyModal] = useState(false);

  const [loadingSmsBox, setLoadingSmsBox] = useState(false);
  const [loadingEmailBox, setLoadingEmailBox] = useState(false);

  useEffect(() => {
    setIsActionsBarOpen(openActions);
  }, [openActions, setIsActionsBarOpen]);

  const toggleBuyModal = useCallback(() => {
    setOpenBuyModal((state) => {
      if (!state) {
        buyModalInitialValues.current = {
          assign_to_entity: "assignable",
          assignable: {
            label:
              assignables[`${getModelName(selectedConversation.attributes.assignable_type)}s`][
                selectedConversation.attributes.assignable_id
              ].attributes.name,
            value: `${selectedConversation.attributes.assignable_type}-${selectedConversation.attributes.assignable_id}`
          }
        };
      }
      return !state;
    });
  }, [assignables, selectedConversation.attributes.assignable_id, selectedConversation.attributes.assignable_type]);

  const renderBuyNumberModal = () => {
    return (
      <DistroModal
        open={openBuyModal}
        closeModal={toggleBuyModal}
        options={{ blockScroll: false }}
        modalClass="buy-numbers-modal relay-modal"
      >
        <BuyNumbers
          auth={auth}
          online={online}
          closeModal={toggleBuyModal}
          initialValues={buyModalInitialValues.current}
        />
      </DistroModal>
    );
  };

  return (
    <>
      {renderBuyNumberModal()}
      {openActions && (
        <Actions
          auth={auth}
          contactable={contactable}
          setOpenSmsBox={setOpenSmsBox}
          loadingSmsBox={loadingSmsBox}
          setOpenEmailBox={setOpenEmailBox}
          loadingEmailBox={loadingEmailBox}
        />
      )}
      {openSmsBox && (
        <SmsBox
          auth={auth}
          online={online}
          setOpenSmsBox={setOpenSmsBox}
          toggleBuyModal={toggleBuyModal}
          setOpenActions={setOpenActions}
          setLoadingSmsBox={setLoadingSmsBox}
          selectedConversation={selectedConversation}
          lastSource={lastContactEventSms?.attributes?.sourceable_id}
          lastChannel={lastContactEventSms?.attributes?.channel_name}
        />
      )}
      {openEmailBox && (
        <EmailBox
          auth={auth}
          online={online}
          setOpenEmailBox={setOpenEmailBox}
          setLoadingEmailBox={setLoadingEmailBox}
          selectedConversation={selectedConversation}
          lastSource={lastContactEventEmail?.attributes?.sourceable_id}
          lastChannel={lastContactEventEmail?.attributes?.channel_name}
        />
      )}
    </>
  );
};

Footer.defaultProps = {
  lastContactEventSms: undefined,
  lastContactEventEmail: undefined
};

Footer.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  setIsActionsBarOpen: PropTypes.func.isRequired,
  lastContactEventSms: PropTypes.instanceOf(Object),
  lastContactEventEmail: PropTypes.instanceOf(Object),
  contactable: PropTypes.instanceOf(Object).isRequired,
  assignables: PropTypes.instanceOf(Object).isRequired,
  selectedConversation: PropTypes.instanceOf(Object).isRequired
};

const mapStateToProps = ({ assignables }) => ({ assignables });

export default connect(mapStateToProps)(Footer);
