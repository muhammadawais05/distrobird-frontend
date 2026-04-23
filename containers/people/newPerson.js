import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRef, useState } from "react";

import PersonFields from "./import/person/fields";
import { FORM_WITH_VALUES } from "../../config/form";
import createPerson from "../../actions/people/createPerson";
import { orgVocab } from "../../lib/resourceUtil/organization";
import generalNotification from "../../lib/notifications/general";
import { openToastr } from "../../reducers/toastrBox/toastrBoxReducer";
import { titleize, parse422Errors, dispatchOtherReplay } from "../../lib/object";

const NewPerson = ({ auth, cancel, online, afterSave, openToastr, createPerson }) => {
  const [error, setError] = useState();
  const [disableSubmit, setDisableSubmit] = useState(false);
  const [channelsData, setChannelsData] = useState({ channelIds: [] });

  const initialValues = useRef({});

  const submit = (values) => {
    const data = { full_name: values.full_name };

    if (values?.group_ids?.length) data.group_ids = values.group_ids.value;

    if (channelsData.channelIds.length) data.channel_ids = channelsData.channelIds;

    if (channelsData.defaultEmailChannelId) data.default_email_channel_id = channelsData.defaultEmailChannelId;

    if (channelsData.defaultPhoneChannelId) data.default_phone_channel_id = channelsData.defaultPhoneChannelId;

    dispatchOtherReplay(submit, values);

    return createPerson(data)
      .then((response) => {
        openToastr(
          generalNotification({
            resource: "people",
            notificationText: `${titleize(orgVocab(auth).contacts.toLowerCase())} created successfully`
          })
        );
        afterSave(response);
      })
      .catch((error) => parse422Errors(error, setError));
  };

  return (
    <Form
      onSubmit={submit}
      initialValues={initialValues}
      subscription={FORM_WITH_VALUES}
      render={({ form, values, errors, submitting, handleSubmit, hasValidationErrors }) => {
        return (
          <form onSubmit={handleSubmit}>
            <div className="input-group custom-fields-wrapper">
              {error?.detail && <p className="error-toast">{error.detail}</p>}
              <PersonFields
                auth={auth}
                form={form}
                online={online}
                values={values}
                errors={errors}
                setChannelsData={setChannelsData}
                setDisableSubmit={setDisableSubmit}
              />
              {!online || disableSubmit || hasValidationErrors || channelsData.channelIds.length === 0 ? (
                ""
              ) : (
                <a
                  className="form-link addition"
                  onClick={() => {
                    if (submitting) return;

                    handleSubmit();
                  }}
                >
                  Save
                </a>
              )}
              {cancel ? <div className="delete-entry" onClick={cancel} /> : ""}
            </div>
          </form>
        );
      }}
    />
  );
};

NewPerson.defaultProps = {
  cancel: undefined
};

NewPerson.propTypes = {
  cancel: PropTypes.func,
  online: PropTypes.bool.isRequired,
  afterSave: PropTypes.func.isRequired,
  openToastr: PropTypes.func.isRequired,
  createPerson: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { openToastr, createPerson })(NewPerson);
