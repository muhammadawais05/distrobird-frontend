import PropTypes from "prop-types";
import { Field } from "react-final-form";

import useAppName from "../../../../../components/hooks/useAppName";
import NumberInput from "../../../../../components/inputs/numberInput";
import CheckboxSlider from "../../../../../components/inputs/checkboxSlider";

const Preferences = ({ values }) => {
  const appName = useAppName();

  return (
    <>
      <div className="input-group">
        <div className="radio-button-group y-axis">
          <label className="input-label" htmlFor="enrich-toggle">
            <div className="toggle-block is-marginless">
              <Field
                className="check"
                component={CheckboxSlider}
                name="auto_enrich_contacts"
                labelClassName="toggle-text"
                label={
                  <span className="">
                    <b>Automatically enrich contacts</b>
                  </span>
                }
              />
            </div>
          </label>
        </div>
      </div>

      <div className="input-group disabled">
        <div className="radio-button-group y-axis">
          <label className="input-label" htmlFor="update-contact-toggle">
            <div className="toggle-block is-marginless">
              <div className="toggle">
                <input disabled="" type="checkbox" id="DNC-toggle" className="check" />
                <b className="b switch" />
                <b className="b track" />
              </div>
              <label htmlFor="update-contact-toggle" className="toggle-text">
                &nbsp;
                <span className="label-text">
                  Update a contact’s information using email signature content&nbsp;
                  <span className="input-disc-tag no-margin">Coming soon</span>
                  <br />
                  <span className="input-label-no-bold m-top">
                    (E.g. Job title, company, website, mobile, office phone)
                  </span>
                </span>
              </label>
            </div>
          </label>
        </div>
      </div>
      <div className="input-group disabled">
        <div className="radio-button-group y-axis">
          <label className="input-label" htmlFor="no-attachment-toggle">
            <div className="toggle-block is-marginless">
              <div className="toggle">
                <input disabled="" type="checkbox" className="check" id="no-attachment-toggle" />
                <b className="b switch" />
                <b className="b track" />
              </div>
              <label htmlFor="no-attachment-toggle" className="toggle-text">
                &nbsp;
                <span className="label-text">
                  <b>No attachments warning</b>
                  <span className="input-disc-tag no-margin">Coming soon</span>
                </span>
              </label>
            </div>
          </label>
          <p className="slideout-nested-text">Display a warning when we think a draft may be missing attachments</p>
        </div>
      </div>
      <div className="input-group">
        <div className="radio-button-group y-axis">
          <label className="input-label" htmlFor="many-recipients-toggle">
            <div className="toggle-block is-marginless">
              <Field
                className="check"
                component={CheckboxSlider}
                labelClassName="toggle-text"
                name="many_recipients_warning"
                label={
                  <span className="">
                    <b>Many recipients warning</b>
                  </span>
                }
              />
            </div>
          </label>
          {values.many_recipients_warning && (
            <>
              <div className="custom-rules-container slideout-nested-text">
                <span>Always confirm before messaging more than&nbsp;&nbsp;</span>
                <Field
                  min={1}
                  isInteger
                  placeholder="10"
                  component={NumberInput}
                  className="input-text sm-input"
                  name="many_recipients_warning_count"
                />
                <span>&nbsp;&nbsp;recipients&nbsp;&nbsp;</span>
              </div>
            </>
          )}
        </div>
      </div>
      <hr className="settings-divider" />
      <div className="input-group">
        <label className="input-label" htmlFor="routing-options">
          <div className="label-text">Notification</div>
        </label>

        <div className="input-sub-group">
          <div className="radio-button-group y-axis">
            <label className="input-label" htmlFor="DNC-notif-2">
              <div className="toggle-block is-marginless">
                <Field
                  className="check"
                  component={CheckboxSlider}
                  labelClassName="toggle-text"
                  name="notify_of_mailbox_sync_errors"
                  label={<span className="">Notify me of mailbox sync errors</span>}
                />
              </div>
            </label>
          </div>
        </div>
      </div>
      <hr className="settings-divider" />
      <div className="input-group">
        <div className="radio-button-group y-axis">
          <label className="input-label" htmlFor="DNC-toggle">
            <div className="toggle-block is-marginless">
              <Field
                className="check"
                name="include_brand"
                component={CheckboxSlider}
                labelClassName="toggle-text"
                label={
                  <span className="">
                    <b>Sent via {`${appName}`}</b>
                  </span>
                }
              />
            </div>
          </label>
        </div>
      </div>
    </>
  );
};

Preferences.propTypes = {
  values: PropTypes.instanceOf(Object).isRequired
};

export default Preferences;
