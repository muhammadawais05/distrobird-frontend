import PropTypes from "prop-types";
import { connect } from "react-redux";
import debounce from "lodash/debounce";
import { Field } from "react-final-form";
import { useMemo, useState, useCallback, useEffect } from "react";

import getPath from "../../../../../../config/url";
import TagInput from "../../../../../../components/inputs/tagInput";
import { stringifyUrlAndParams } from "../../../../../../lib/object";
import getNumbers from "../../../../../../actions/numbers/getNumbers";
import getChannels from "../../../../../../actions/channels/getChannels";
import { getNameForTag } from "../../../../../../lib/resourceUtil/people";
import { getNumberForTag } from "../../../../../../lib/resourceUtil/inbox";
import createChannel from "../../../../../../actions/channels/createChannel";

const ENABLED = { placeholder: "Type here...", input: {} };
const DISABLED = { placeholder: "", input: { disabled: "disabled" } };

const Component = ({
  auth,
  form,
  online,
  values,
  disabled,
  getNumbers,
  showSource,
  showChannel,
  getChannels,
  sourceParams,
  channelParams,
  createChannel
}) => {
  const [sourceData, setSourceData] = useState({});
  const [channelData, setChannelData] = useState({});
  const [sourceInputAttrs, setSourceInputAttrs] = useState(ENABLED);
  const [channelInputAttrs, setChannelInputAttrs] = useState(ENABLED);
  const [sourceSearchParams] = useState(
    () => sourceParams || { type: "for_like_number_for_member", per_page: 10 }
  );
  const [channelSearchParams] = useState(
    () =>
      channelParams || {
        per_page: 10,
        type: "for_person_search",
        channel_type: "phone_number"
      }
  );

  const channelSuggestions = useMemo(() => {
    if (!channelData.channel) return [];

    return Object.values(channelData.channel).map((channel) =>
      getNameForTag(channel, channelData.person)
    );
  }, [channelData]);

  const sourceSuggestions = useMemo(() => {
    if (!sourceData.number) return [];

    return Object.values(sourceData.number).map((number) =>
      getNumberForTag(number, sourceData)
    );
  }, [sourceData]);

  useEffect(() => {
    setSourceInputAttrs(
      values.source?.length === 1 || disabled ? DISABLED : ENABLED
    );
  }, [values.source, disabled]);

  useEffect(() => {
    setChannelInputAttrs(
      values.channel?.length === 5 || disabled ? DISABLED : ENABLED
    );
  }, [values.channel, disabled]);

  const getNumberSourceSuggestions = useCallback(
    (number) => {
      if (!online || !number.trim().length || !auth.organization?.id) return;

      const url = stringifyUrlAndParams(
        getPath("numbersPath", {
          organization_id: auth.organization.id
        }).as,
        { number, ...sourceSearchParams }
      );

      getNumbers(url, true)
        .then((res) => setSourceData(res))
        .catch();
    },
    [online, auth.organization?.id, getNumbers, sourceSearchParams]
  );

  const debounceHandleNumberSourceSearch = useCallback(
    debounce(getNumberSourceSuggestions, 300),
    [getNumberSourceSuggestions]
  );

  const getChannelSuggestions = useCallback(
    (query) => {
      if (!online || !query.trim().length || !auth.organization?.id) return;

      const url = stringifyUrlAndParams(
        getPath("channelsPath", { organization_id: auth.organization.id }).as,
        { query, ...channelSearchParams }
      );

      getChannels(url, true)
        .then((res) => setChannelData(res))
        .catch();
    },
    [online, getChannels, channelSearchParams, auth.organization?.id]
  );

  const debounceHandleChannelSearch = useCallback(
    debounce(getChannelSuggestions, 300),
    [getChannelSuggestions]
  );

  const onHandleAddition = useCallback(
    (channel, inputValue, inputName) => {
      if (!online || !auth.organization?.id) return;

      if (channel.id) {
        form.change(inputName, [...(inputValue || []), channel]);
      } else {
        setChannelInputAttrs(DISABLED);
        // dispatchOtherReplay(onHandleAddition, group);

        createChannel({
          channel: channel.name,
          type: "for_channel_with_person"
        })
          .then((res) => {
            const newChannel = Object.values(res.channel)[0];
            form.change(inputName, [
              ...(inputValue || []),
              getNameForTag(newChannel, res.person)
            ]);
          })
          .catch() // todo how do we display say a phone number invalid error?
          .finally(() => setChannelInputAttrs(ENABLED));
      }
    },
    [auth.organization?.id, createChannel, form, online]
  );

  return (
    <>
      {showSource && (
        <div className="email-details-input-group">
          <label htmlFor="email-to" className="email-to">
            From:
          </label>
          <div className="recipient-tag-wrapper">
            <Field
              name="source"
              component={TagInput}
              suggestions={sourceSuggestions}
              inputAttributes={sourceInputAttrs.input}
              placeholder={sourceInputAttrs.placeholder}
              getSuggestions={debounceHandleNumberSourceSearch}
            />
          </div>
        </div>
      )}
      {showChannel && (
        <div className="email-details-input-group">
          <label htmlFor="email-to" className="email-to">
            To:
          </label>

          <div className="recipient-tag-wrapper">
            <Field
              allowNew
              name="channel"
              component={TagInput}
              suggestions={channelSuggestions}
              handleAddition={onHandleAddition}
              inputAttributes={channelInputAttrs.input}
              placeholder={channelInputAttrs.placeholder}
              getSuggestions={debounceHandleChannelSearch}
            />
          </div>
        </div>
      )}
    </>
  );
};

Component.defaultProps = {
  disabled: false,
  showSource: true,
  showChannel: true,
  sourceParams: undefined,
  channelParams: undefined
};

Component.propTypes = {
  disabled: PropTypes.bool,
  showSource: PropTypes.bool,
  showChannel: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  getNumbers: PropTypes.func.isRequired,
  getChannels: PropTypes.func.isRequired,
  createChannel: PropTypes.func.isRequired,
  sourceParams: PropTypes.instanceOf(Object),
  channelParams: PropTypes.instanceOf(Object),
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getChannels, getNumbers, createChannel })(
  Component
);
