import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useEffect, useRef, useState } from "react";

import ChannelRow from "./row";
import ChannelField from "./field";
import {
  parse422Errors,
  dispatchOtherReplay
} from "../../../../../../lib/object";
import createChannel from "../../../../../../actions/channels/createChannel";
import OnFormFieldChange from "../../../../../../components/onFormFieldChange";

const Component = ({
  auth,
  form,
  values,
  errors,
  online,
  createChannel,
  setChannelsData,
  setDisableSubmit
}) => {
  const onValidation = useRef();

  const [channels, setChannels] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState();
  const [hasSubmitError, setHasSubmitError] = useState(false);

  const [isAsyncValidating, setIsAsyncValidating] = useState(false);
  const [defaultPhoneChannelId, setDefaultPhoneChannelId] = useState();
  const [defaultEmailChannelId, setDefaultEmailChannelId] = useState();

  const setIsAsyncValidatingChannel = (validating) => {
    if (isAsyncValidating !== validating) {
      setIsAsyncValidating(validating);
      setDisableSubmit(validating);
    }
  };

  const setOnAsyncValidation = (fn) => {
    onValidation.current = fn;
  };

  useEffect(() => {
    setChannelsData({
      channelIds: Object.keys(channels),
      defaultEmailChannelId,
      defaultPhoneChannelId
    });
  }, [setChannelsData, channels, defaultPhoneChannelId, defaultEmailChannelId]);

  const handleSubmit = (data) => {
    if (!online || !auth.organization?.id) return undefined;

    setSubmitting(true);
    setDisableSubmit(true);
    dispatchOtherReplay(handleSubmit, data);

    return createChannel(data)
      .then((response) => {
        setError();
        setChannels({ ...channels, ...response.channel });
      })
      .catch((err) => {
        // NOTE: Doing this because this submission is not the form submission
        // so borrowing asyncValidate UI theming
        const errObj = parse422Errors(err, setError);
        if (errObj?.channel) {
          setHasSubmitError(true);
          onValidation.current({
            asyncValidating: false,
            asyncErrorMessage: errObj.channel
          });
        }
      })
      .finally(() => {
        setSubmitting(false);
        setDisableSubmit(false);
      });
  };

  const onRemoveChannel = (id) => {
    const newChannels = Object.keys(channels).reduce((acc, cur) => {
      if (cur !== id) acc[cur] = channels[cur];
      return acc;
    }, {});
    if (id === defaultEmailChannelId) setDefaultEmailChannelId();
    else if (id === defaultPhoneChannelId) setDefaultPhoneChannelId();
    setChannels(newChannels);
  };

  const cannotSubmit =
    !online || submitting || !!errors.channel || isAsyncValidating;

  return (
    <div className="input-group">
      <ChannelField
        auth={auth}
        form={form}
        error={error}
        values={values}
        errors={errors}
        online={online}
        setError={setError}
        setOnAsyncValidation={setOnAsyncValidation}
        setIsAsyncValidatingChannel={setIsAsyncValidatingChannel}
      />

      <OnFormFieldChange
        field="channel"
        onChange={() => {
          setDisableSubmit(!!errors.channel);
          if (hasSubmitError) {
            setHasSubmitError(false);
            onValidation.current({ asyncValidating: false });
          }
        }}
      />

      <div className="input-sub-group slide-down">
        <a
          onClick={() => {
            if (!cannotSubmit) handleSubmit({ channel: values.channel });
          }}
          className={`form-link addition${cannotSubmit ? " disabled" : ""}`}
        >
          Add{" "}
          {values.channel_type?.value === "phone_number" ? "number" : "email"}
        </a>
      </div>

      <div className="input-sub-group slide-down">
        {Object.values(channels).map((channel) => {
          return (
            <ChannelRow
              key={channel.id}
              channel={channel}
              onRemoveChannel={onRemoveChannel}
              defaultChannelId={
                channel.attributes.channel_type === "email"
                  ? defaultEmailChannelId
                  : defaultPhoneChannelId
              }
              setDefaultChannelId={
                channel.attributes.channel_type === "email"
                  ? setDefaultEmailChannelId
                  : setDefaultPhoneChannelId
              }
            />
          );
        })}
      </div>
    </div>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  createChannel: PropTypes.func.isRequired,
  setChannelsData: PropTypes.func.isRequired,
  setDisableSubmit: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  errors: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { createChannel })(Component);
