import dayjs from "dayjs";
import Link from "next/link";
import PropTypes from "prop-types";
import { Field, FormSpy } from "react-final-form";

import getPath from "../../../config/url";
import TextArea from "../../../components/inputs/textarea";
import Checkbox from "../../../components/inputs/checkbox";
import DatePicker from "../../../components/inputs/datePicker";
import CheckboxSlider from "../../../components/inputs/checkboxSlider";
import TimezoneSelect from "../../../components/fields/timezoneSelect";

const Delivery = ({ auth, form }) => {
  const onDueAtChange = (dueAt) => {
    form.change("due_at", dueAt);
    const due_at = Array.isArray(dueAt) ? dueAt[0] : dueAt;
    if (!due_at) {
      form.change("enable_reminders", false);
      form.change("reminders", []);
    }
  };

  const onSendAtChange = (sendAt, dueAt) => {
    form.change("send_at", sendAt);
    const send_at = Array.isArray(sendAt) ? sendAt[0] : sendAt;
    const due_at = Array.isArray(dueAt) ? dueAt[0] : dueAt;
    if (due_at && dayjs(send_at).isAfter(dayjs(due_at))) {
      onDueAtChange(sendAt);
    }
  };

  const params = { organization_id: auth.organization.attributes.slug };
  const ToOrgSettings = () => (
    <Link {...getPath("organizationSettingsPath", params)}>
      <a target="_blank" rel="noreferrer noopener">
        go to organization settings
      </a>
    </Link>
  );

  const {
    attributes: { city, state, address, support_email_id, support_phone_number_id }
  } = auth.organization;
  return (
    <>
      <div className="input-group">
        <label className="input-label">
          <div className="label-text">Optional Message</div>
        </label>
        <Field name="message" component={TextArea} className="input-textarea" />
      </div>
      <div className="input-group">
        <div className="checkbox-group">
          <Field
            type="checkbox"
            className="checkbox"
            component={Checkbox}
            name="request_address"
            label="<b>Request Address</b>"
            labelClassName="checkbox-label"
          />
        </div>
      </div>
      <div className="input-group">
        <label className="input-label">
          <div className="label-text">Send via</div>
        </label>
        <div className="checkbox-wrapper">
          <div className="checkbox-group">
            <Field
              label="Email"
              type="checkbox"
              component={Checkbox}
              className="checkbox"
              name="send_via_email"
              labelClassName="checkbox-label"
            />
          </div>
          <div className="checkbox-group">
            <Field
              label="SMS"
              type="checkbox"
              name="send_via_sms"
              className="checkbox"
              component={Checkbox}
              labelClassName="checkbox-label"
            />
          </div>
        </div>
      </div>
      <FormSpy>
        {({ values }) => {
          const sendAt = values.send_at;
          const dueAt = values.due_at;
          const send_at = Array.isArray(sendAt) ? sendAt[0] : sendAt;
          const due_at = Array.isArray(dueAt) ? dueAt[0] : dueAt;
          return (
            <>
              <div className="input-group">
                <div className="input-sub-group">
                  <div className="single-line">
                    {(values.send_via_sms || values.send_via_email) && (
                      <div className="single-line-child">
                        <label className="input-label">
                          <div className="label-text">Send</div>
                        </label>
                        <Field
                          withTime
                          name="send_at"
                          options={{
                            altInput: true,
                            minDate: "today",
                            altFormat: "H:i J F, Y",
                            dateFormat: "d-m-Y H:i"
                          }}
                          component={DatePicker}
                          className="static-content"
                          placeholder="Select custom date and time..."
                          onChange={(date) => onSendAtChange(date, values.due_at)}
                          validate={(date) => {
                            if (!date) return "Required";
                            if (Array.isArray(date) && !date.length) {
                              return "Required";
                            }
                          }}
                        />
                      </div>
                    )}
                    <div className="single-line-child">
                      <label className="input-label">
                        <div className="label-text">Due</div>
                      </label>
                      <Field
                        withTime
                        name="due_at"
                        options={{
                          altInput: true,
                          altFormat: "H:i J F, Y",
                          dateFormat: "d-m-Y H:i",
                          minDate: Array.isArray(values.send_at) ? values.send_at[0] : values.send_at
                        }}
                        component={DatePicker}
                        className="static-content"
                        onChange={(date) => onDueAtChange(date)}
                        placeholder="Select custom date and time..."
                      />
                    </div>
                  </div>
                </div>
              </div>
              {(due_at || send_at) && (
                <div className="input-group">
                  <TimezoneSelect name="timezone" label="Timezone" />
                </div>
              )}
            </>
          );
        }}
      </FormSpy>
      <div className="input-group">
        <div className="toggle-block">
          <Field
            className="check"
            name="show_support_email"
            component={CheckboxSlider}
            labelClassName="toggle-text"
            label="<b>Show support email</b>"
          />
        </div>
        {support_email_id ? (
          <></>
        ) : (
          <p className="input-info-text">
            {"You haven't set a support email, please "}
            <ToOrgSettings />
            {" to set one."}
          </p>
        )}
      </div>
      <div className="input-group">
        <div className="toggle-block">
          <Field
            className="check"
            component={CheckboxSlider}
            labelClassName="toggle-text"
            name="show_support_phone_number"
            label="<b>Show support phone number</b>"
          />
        </div>
        {support_phone_number_id ? (
          <></>
        ) : (
          <p className="input-info-text">
            {"You haven't set a support phone number, please "}
            <ToOrgSettings />
            {" to set one."}
          </p>
        )}
      </div>
      <div className="input-group">
        <div className="toggle-block">
          <Field
            className="check"
            component={CheckboxSlider}
            name="show_support_address"
            labelClassName="toggle-text"
            label="<b>Show support address</b>"
          />
        </div>
        {address || city || state ? (
          <></>
        ) : (
          <p className="input-info-text">
            {"You haven't set a support address, please "}
            <ToOrgSettings />
            {" to set one."}
          </p>
        )}
      </div>
    </>
  );
};

Delivery.propTypes = {
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Delivery;
