import Link from "next/link";
import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useCallback, useState } from "react";

import ComingSoon from "./comingSoon";
import getPath from "../../../../../config/url";
import EmailTagInput from "../../../emailTagInput";
import OrderMembersModal from "./orderMembersModal";
import Image from "../../../../../components/image";
import getModel from "../../../../../config/modelMap";
import DistroModal from "../../../../../components/modal";
import TextInput from "../../../../../components/inputs/textInput";
import useAppName from "../../../../../components/hooks/useAppName";
import RadioInput from "../../../../../components/inputs/radioInput";
import NumberInput from "../../../../../components/inputs/numberInput";
import { orgVocab } from "../../../../../lib/resourceUtil/organization";
import tooltipIconImage from "../../../../../public/images/tooltip-icon.svg";
import CheckboxSlider from "../../../../../components/inputs/checkboxSlider";
import { routingModes, dailySendPeriods } from "../../../../../lib/resourceUtil/emailInboxes";

const General = ({
  auth,
  online,
  values,
  change,
  assignableId,
  assignableType,
  validatingEmailsToCc,
  validatingEmailsToBcc,
  emailInboxAssignableId,
  setValidatingEmailsToCc,
  setValidatingEmailsToBcc
}) => {
  const appName = useAppName();

  const contactsVocab = orgVocab(auth).contacts;

  const [openOrderModal, setOpenOrderModal] = useState(false);

  const toggleOrderMemberModal = useCallback(() => {
    setOpenOrderModal((state) => !state);
  }, []);

  return (
    <>
      <DistroModal
        open={openOrderModal}
        closeModal={toggleOrderMemberModal}
        modalClass="add-disposition-modal relay-modal"
      >
        <OrderMembersModal
          auth={auth}
          online={online}
          teamId={assignableId}
          rankableId={emailInboxAssignableId}
          closeOrderingModal={toggleOrderMemberModal}
          rankingType={`${values.route_mode}_ranking`}
          rankableType={getModel("email_inbox_assignable")}
        />
      </DistroModal>
      <div className="input-group">
        <label className="input-label" htmlFor="email-inbox-sender-info">
          <span className="label-text">Name</span>
        </label>
        <Field
          name="name"
          type="text"
          component={TextInput}
          className="input-text"
          placeholder="Ryan Howard"
          id="email-inbox-sender-info"
        />
        <p className="input-info">All outgoing emails from this mailbox will have this name appended to it</p>
      </div>
      <hr className="settings-divider" />
      <div className="input-group">
        <label className="input-label" htmlFor="campaign-timezone">
          <span className="label-text">CRM email to bcc</span>
        </label>
        <EmailTagInput
          online={online}
          change={change}
          name="crm_emails_to_bcc"
          value={values.crm_emails_to_bcc}
          validatingEmail={validatingEmailsToBcc}
          setValidatingEmail={setValidatingEmailsToBcc}
        />
        <p className="input-info">All outgoing emails from this mailbox will also bcc this CRM email address</p>
      </div>
      <div className="input-group">
        <label className="input-label" htmlFor="campaign-timezone">
          <span className="label-text">CC all emails from this inbox to</span>
        </label>
        <EmailTagInput
          online={online}
          change={change}
          name="emails_to_cc"
          value={values.emails_to_cc}
          validatingEmail={validatingEmailsToCc}
          setValidatingEmail={setValidatingEmailsToCc}
        />
      </div>
      <hr className="settings-divider" />
      <div className="input-group">
        <label className="input-label has-sub" htmlFor="max-calls-number">
          <div className="label-text">Daily send limit</div>
        </label>
        <p className="input-info-text">The maximum number of emails that {appName} will send from this inbox per day</p>

        {dailySendPeriods.map((option) => (
          <div key={option.value} className="radio-button-group y-axis">
            <div className="radio-button-wrapper">
              <Field
                type="radio"
                value={option.value}
                label={option.label}
                component={RadioInput}
                name="daily_send_limit"
                className="radio-button"
                labelClassName="radio-button-label"
              />
            </div>
          </div>
        ))}

        {values.daily_send_limit === "day" && (
          <div className="input-sub-group singline offset is-top">
            <div className="radio-button-group y-axis">
              <div className="input-sub-group halfed">
                <div className="static-input-group">
                  <Field
                    min={1}
                    isInteger
                    type="text"
                    component={NumberInput}
                    name="daily_start_count"
                    className="input-text static-right"
                    validate={(val) => (val ? undefined : "Enter a value")}
                  />
                  <div className="static-content right">{contactsVocab}</div>
                </div>
              </div>
            </div>
          </div>
        )}

        <div>
          <a>
            <b>
              <i className="fa fa-info-circle" /> Find out more
            </b>
          </a>{" "}
          about daily send limits
        </div>
      </div>
      <hr className="settings-divider" />
      {assignableType === "team" && (
        <>
          <div className="input-group">
            <label className="input-label" htmlFor="">
              <div className="label-text">Routing options</div>
            </label>
            <div className="input-group">
              <div className="radio-button-group y-axis">
                {routingModes.map((option) => (
                  <div className="radio-button-wrapper" key={option.value}>
                    <Field
                      type="radio"
                      name="route_mode"
                      value={option.value}
                      component={RadioInput}
                      className="radio-button"
                      renderLabel={(onLabelClick) => (
                        <label onClick={onLabelClick} className="radio-button-label has-tooltip">
                          <span>{option.label}</span>
                          {option.toolTip ? (
                            <div className="tooltip-group">
                              <Image alt="tooltip icon" className="tooltip-icon" src={tooltipIconImage} />
                              <div className="tooltip-content">
                                {option.toolTip}
                                <div className="tooltip-content-ext" />
                              </div>
                            </div>
                          ) : null}
                        </label>
                      )}
                    />
                  </div>
                ))}
              </div>
            </div>

            {["round_robin", "fixed_order"].includes(values.route_mode) && (
              <div className="input-sub-group offset">
                <p>Messages are assigned to agents individually based on the same fixed order</p>
                <a className="form-link addition" onClick={toggleOrderMemberModal}>
                  Set/edit order
                </a>
              </div>
            )}
          </div>
          <hr className="settings-divider" />
        </>
      )}

      <div className="input-group">
        <label className="input-label" htmlFor="last-phone-number-toggle">
          <div className="toggle-block is-marginless">
            <Field
              className="check"
              name="track_email_opens"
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
          <p className="slideout-nested-text">&nbsp;Get notified when a recipient opens or reads your email</p>
        </div>
      </div>
      <div className="input-group">
        <label className="input-label" htmlFor="last-phone-number-toggle">
          <div className="toggle-block is-marginless">
            <Field
              className="check"
              name="track_link_clicks"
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
          <div className="slideout-nested-text">Get notified when a recipient clicks a link in your email</div>
        </div>
        <p className="filters-section has-text">
          Link tracking increases the likelihood that your emails will end up in spam. We don’t recommend enabling this
          feature
        </p>
      </div>

      <hr className="settings-divider" />
      <ComingSoon />
      <hr className="settings-divider" />
      <div className="input-group">
        <label className="input-label" htmlFor="DNC-toggle">
          <span className="">
            <b>Do not contact domains</b>
          </span>
        </label>
        <div className="">
          <Link
            passHref
            {...getPath("dncPath", {
              organization_id: auth.organization.attributes.slug
            })}
          >
            <a>
              <button type="button" className="button is-outlined is-rounded">
                <b>Add contact to DNC</b>
              </button>
            </a>
          </Link>
        </div>
      </div>
    </>
  );
};

General.propTypes = {
  online: PropTypes.bool.isRequired,
  change: PropTypes.func.isRequired,
  assignableId: PropTypes.string.isRequired,
  assignableType: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  validatingEmailsToCc: PropTypes.bool.isRequired,
  validatingEmailsToBcc: PropTypes.bool.isRequired,
  setValidatingEmailsToCc: PropTypes.func.isRequired,
  setValidatingEmailsToBcc: PropTypes.func.isRequired,
  emailInboxAssignableId: PropTypes.string.isRequired
};

export default General;
