import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Field, Form } from "react-final-form";
import { useRef, useState } from "react";

import Footer from "../sections/footer";
import SmartSend from "../sections/smartSend";
import RoutingOptions from "../sections/routingOptions";
import AddSourceables from "../sections/addSourceables";
import { parse422Errors } from "../../../../../../lib/object";
import { FORM_WITH_VALUES } from "../../../../../../config/form";
import CheckboxSlider from "../../../../../../components/inputs/checkboxSlider";
import showEmailCampaign from "../../../../../../actions/emailCampaigns/showEmailCampaign";
import updateEmailCampaign from "../../../../../../actions/emailCampaigns/updateEmailCampaign";
import { emailAssignEmailsValues, emailAssignEmailsInitialValues } from "../../../../../../lib/resourceUtil/campaign";

const sourceableTypes = ["email_inboxes"];

const AssignEmails = ({
  auth,
  online,
  campaign,
  sequence,
  nextStage,
  previousStage,
  updateStepsData,
  showEmailCampaign,
  updateEmailCampaign
}) => {
  const initialValues = useRef(emailAssignEmailsInitialValues(campaign));

  const [error, setError] = useState(null);

  const onSubmit = (values) => {
    if (!online) return undefined;

    const payload = emailAssignEmailsValues(values, campaign);
    payload.type = "for_campaign_sourceables";

    return updateEmailCampaign(payload)
      .then((res) => {
        updateStepsData(res);
        nextStage();
      })
      .catch((err) => parse422Errors(err, setError));
  };

  return (
    <Form
      onSubmit={onSubmit}
      subscription={FORM_WITH_VALUES}
      initialValues={initialValues.current}
      render={({ values, handleSubmit, hasValidationErrors, submitting }) => (
        <form className="inner" noValidate="" onSubmit={handleSubmit}>
          {error && <p className="error-toast">{error?.detail}</p>}
          <section className="form-body">
            <div className="input-group">
              <label htmlFor="set-caller-id" className="input-label single-line">
                <div className="label-text has-tooltip">
                  <span>Set Email address</span>
                </div>
              </label>
              <AddSourceables
                multi
                auth={auth}
                online={online}
                campaign={campaign}
                sequence={sequence}
                inputName="sourceables"
                placeholder="Search by email"
                sourceableTypes={sourceableTypes}
                sourceableFetcher={showEmailCampaign}
              />
            </div>
            <hr className="settings-divider" />
            <div className="input-group">
              <label className="input-label" htmlFor="last-phone-number-toggle">
                <div className="toggle-block is-marginless">
                  <Field
                    className="check"
                    name="track_opens"
                    component={CheckboxSlider}
                    labelClassName="toggle-text"
                    label={
                      <span className="">
                        <b>Track email opens</b>
                      </span>
                    }
                  />
                </div>
              </label>
              <div className="input-desc-text offset">
                <p className="">Get notified when a recipient opens or reads your email</p>
              </div>
            </div>
            <div className="input-group">
              <label className="input-label" htmlFor="last-phone-number-toggle">
                <div className="toggle-block is-marginless">
                  <Field
                    className="check"
                    name="track_links"
                    component={CheckboxSlider}
                    labelClassName="toggle-text"
                    label={
                      <span className="">
                        <b>Track when links in your email has been clicked</b>
                      </span>
                    }
                  />
                </div>
              </label>
              <div className="input-desc-text offset">
                <div className="">Get notified when a recipient clicks a link in your email</div>
              </div>
              <p className="filters-section has-text">
                Link tracking increases the likelihood that your emails will end up in spam. For best campaign results,
                we don’t recommend enabling this feature
              </p>
            </div>
            {campaign.attributes.run_mode === "manual" && (
              <>
                <hr className="settings-divider" />
                <RoutingOptions />
              </>
            )}
            {campaign.attributes.run_mode === "manual" && values.routing_mode === "fcfs" ? null : (
              <>
                <hr className="settings-divider" />
                <SmartSend auth={auth} values={values} />
              </>
            )}
            {/* <div className="input-group">
              <label className="input-label" htmlFor="auto-responder-toggle">
                <div className="toggle-block is-marginless">
                  <div className="toggle disabled">
                    <input disabled="" type="checkbox" className="check disabled" id="last-phone-number-toggle" />
                    <b className="b switch" />
                    <b className="b track" />
                  </div>
                  <label className="toggle-text" htmlFor="auto-responder-toggle">
                    &nbsp;
                  </label>
                </div>
                <span className="">
                  <b>Auto pause audience</b> <span className="input-disc-tag">Coming soon</span>
                </span>
              </label>
              <div className="input-desc-text offset">
                <p className="">Auto pause audience members with OOO/auto responders.</p>
              </div>
            </div> */}
          </section>
          <Footer
            submitting={submitting}
            previousStage={previousStage}
            disabled={hasValidationErrors || submitting || !online}
          />
        </form>
      )}
    />
  );
};

AssignEmails.propTypes = {
  online: PropTypes.bool.isRequired,
  nextStage: PropTypes.func.isRequired,
  previousStage: PropTypes.func.isRequired,
  updateStepsData: PropTypes.func.isRequired,
  showEmailCampaign: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateEmailCampaign: PropTypes.func.isRequired,
  campaign: PropTypes.instanceOf(Object).isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { showEmailCampaign, updateEmailCampaign })(AssignEmails);
