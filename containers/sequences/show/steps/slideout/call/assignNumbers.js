import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRef, useMemo, useState } from "react";

import Acw from "./acw";
import Footer from "../sections/footer";
import SmartSend from "../sections/smartSend";
import Image from "../../../../../../components/image";
import RoutingOptions from "../sections/routingOptions";
import AddSourceables from "../sections/addSourceables";
import BuyNumbers from "../../../../../numbers/buyNumbers";
import DistroModal from "../../../../../../components/modal";
import { FORM_WITH_VALUES } from "../../../../../../config/form";
import { checkMemberCan } from "../../../../../common/can/member";
import { CREATE_NUMBERS } from "../../../../../../config/ability/constants";
import tooltipIconImage from "../../../../../../public/images/tooltip-icon.svg";
import { parse422Errors, dispatchOtherReplay } from "../../../../../../lib/object";
import showCallCampaign from "../../../../../../actions/callCampaigns/showCallCampaign";
import updateCallCampaign from "../../../../../../actions/callCampaigns/updateCallCampaign";
import { callAssignNumbersValues, callAssignNumbersInitialValues } from "../../../../../../lib/resourceUtil/campaign";

const BUY_NUMBER_ACTIONS = [CREATE_NUMBERS];
const sourceableTypes = ["number_groups", "numbers"];

const AssignChannel = ({
  auth,
  online,
  campaign,
  sequence,
  nextStage,
  previousStage,
  updateStepsData,
  showCallCampaign,
  updateCallCampaign
}) => {
  const initialValues = useRef(callAssignNumbersInitialValues(campaign));

  const [error, setError] = useState(null);
  const [openBuyModal, setOpenBuyModal] = useState(false);

  const toggleBuyModal = () => setOpenBuyModal(!openBuyModal);

  const canBuyNumbers = useMemo(() => checkMemberCan({ auth, actions: BUY_NUMBER_ACTIONS }), [auth]);

  const renderBuyNumberModal = () => {
    return (
      <DistroModal
        open={openBuyModal}
        closeModal={toggleBuyModal}
        options={{ blockScroll: false }}
        modalClass="buy-numbers-modal relay-modal"
      >
        <BuyNumbers auth={auth} online={online} closeModal={toggleBuyModal} />
      </DistroModal>
    );
  };

  const onSubmit = (values) => {
    if (!online) return undefined;

    const payload = callAssignNumbersValues(values, campaign);
    payload.type = "for_campaign_sourceables";

    dispatchOtherReplay(onSubmit, values);

    return updateCallCampaign(payload)
      .then((res) => {
        updateStepsData(res);
        nextStage();
      })
      .catch((err) => parse422Errors(err, setError));
  };

  return (
    <>
      {renderBuyNumberModal()}
      <Form
        onSubmit={onSubmit}
        subscription={FORM_WITH_VALUES}
        initialValues={initialValues.current}
        render={({ values, handleSubmit, hasValidationErrors, submitting }) => (
          <form className="inner" noValidate="" onSubmit={handleSubmit}>
            {error && <p className="error-toast">{error?.detail}</p>}
            <section className="form-body">
              <div className="input-group">
                <label className="input-label single-line">
                  <div className="label-text has-tooltip">
                    <span>Set numbers</span>
                    <div className="tooltip-group">
                      <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                      <div className="tooltip-content">
                        For better answer rate, select a number or number group with caller IDs that match with your
                        contacts’ local area codes.
                        <div className="tooltip-content-ext" />
                      </div>
                    </div>
                  </div>
                  {canBuyNumbers && (
                    <a onClick={toggleBuyModal} className="form-link addition">
                      + Buy More Numbers
                    </a>
                  )}
                </label>
                <AddSourceables
                  multi
                  auth={auth}
                  online={online}
                  campaign={campaign}
                  sequence={sequence}
                  inputName="sourceables"
                  sourceableTypes={sourceableTypes}
                  sourceableFetcher={showCallCampaign}
                  placeholder="Select number/number group(s)"
                />
              </div>
              <hr className="settings-divider" />
              {campaign.attributes.run_mode === "manual" && (
                <>
                  <RoutingOptions />
                  <hr className="settings-divider" />
                </>
              )}
              {campaign.attributes.run_mode === "manual" && values.routing_mode === "fcfs" ? null : (
                <>
                  <SmartSend auth={auth} />
                  <hr className="settings-divider" />
                </>
              )}
              <Acw values={values} />
            </section>
            <Footer
              submitting={submitting}
              previousStage={previousStage}
              disabled={hasValidationErrors || submitting || !online}
            />
          </form>
        )}
      />
    </>
  );
};

AssignChannel.propTypes = {
  online: PropTypes.bool.isRequired,
  nextStage: PropTypes.func.isRequired,
  previousStage: PropTypes.func.isRequired,
  updateStepsData: PropTypes.func.isRequired,
  showCallCampaign: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateCallCampaign: PropTypes.func.isRequired,
  campaign: PropTypes.instanceOf(Object).isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { showCallCampaign, updateCallCampaign })(AssignChannel);
