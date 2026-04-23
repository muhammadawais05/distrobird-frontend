import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import debounce from "lodash/debounce";
import { Field } from "react-final-form";
import { useMemo, useState, useCallback } from "react";

import getPath from "../../../../../../config/url";
import TagInput from "../../../../../../components/inputs/tagInput";
import { stringifyUrlAndParams } from "../../../../../../lib/object";
import getChannels from "../../../../../../actions/channels/getChannels";
import { getEmailForTag } from "../../../../../../lib/resourceUtil/inbox";
import { getNameForTag } from "../../../../../../lib/resourceUtil/people";
import createChannel from "../../../../../../actions/channels/createChannel";
import getEmailInboxAssignables from "../../../../../../actions/emailInboxAssignables/getEmailInboxAssignables";

const EmailFields = ({
  auth,
  form,
  online,
  values,
  disabled,
  showSource,
  showChannel,
  sourceParams,
  channelParams,
  initialValues
}) => {
  const dispatch = useDispatch();

  // NOTE: this handles cases when Compose component is initialized and there are cc and bcc channels already set
  const [openCc, setOpenCc] = useState(() => values.cc?.length > 0);
  const [openBcc, setOpenBcc] = useState(() => values.bcc?.length > 0);

  const [sourceSearchParams] = useState(() => sourceParams || { type: "for_like_email_for_member", per_page: 10 });
  const [channelSearchParams] = useState(
    () => channelParams || { per_page: 10, channel_type: "email", type: "for_person_search" }
  );

  const [sourceData, setSourceData] = useState(() => initialValues?.sourceData || {});
  const [channelData, setChannelData] = useState(() => initialValues?.channelData || {});
  const [inputAttributes, setInputAttributes] = useState(disabled ? { disabled: "disabled" } : {});

  const suggestions = useMemo(() => {
    if (!channelData.channel) return [];

    return Object.values(channelData.channel).map((channel) => getNameForTag(channel, channelData.person));
  }, [channelData]);

  const sourceSuggestions = useMemo(() => {
    if (!sourceData.email_inbox_assignable) return [];

    return Object.values(sourceData.email_inbox_assignable).map((eia) => getEmailForTag(eia, sourceData));
  }, [sourceData]);

  const sourceInputAttrs = useMemo(
    () =>
      values.source?.length === 1 || disabled
        ? { placeholder: "", input: { disabled: "disabled" } }
        : { placeholder: "", input: {} },
    [values.source, disabled]
  );

  const onCcClick = useCallback(() => {
    if (openCc) form.change("cc", undefined);
    setOpenCc(!openCc);
  }, [form, openCc]);

  const onBccClick = useCallback(() => {
    if (openBcc) form.change("bcc", undefined);
    setOpenBcc(!openBcc);
  }, [form, openBcc]);

  const getSourceSuggestions = useCallback(
    (email) => {
      if (!online || !email.trim().length || !auth.organization?.id) return;

      const url = stringifyUrlAndParams(
        getPath("emailInboxAssignablesPath", { organization_id: auth.organization.id }).route,
        { ...sourceSearchParams, email }
      );

      dispatch(getEmailInboxAssignables(url))
        .then((res) => setSourceData(res))
        .catch();
    },
    [online, sourceSearchParams, auth.organization?.id, dispatch]
  );

  const debounceHandleSourceSearch = useCallback(debounce(getSourceSuggestions, 300), [getSourceSuggestions]);

  const getChannelSuggestions = useCallback(
    (query) => {
      if (!online || !query.trim().length || !auth.organization?.id) return;

      const url = stringifyUrlAndParams(getPath("channelsPath", { organization_id: auth.organization.id }).as, {
        ...channelSearchParams,
        query
      });

      dispatch(getChannels(url, true))
        .then((res) => setChannelData(res))
        .catch();
    },
    [online, dispatch, channelSearchParams, auth.organization?.id]
  );

  const debounceHandleChannelSearch = useCallback(debounce(getChannelSuggestions, 300), [getChannelSuggestions]);

  const onHandleAddition = useCallback(
    (channel, inputValue, inputName) => {
      if (!online || !auth.organization?.id) return;

      if (channel.id) {
        form.change(inputName, [...(inputValue || []), channel]);
      } else {
        setInputAttributes({ disabled: "disabled" });
        // dispatchOtherReplay(onHandleAddition, group);

        dispatch(createChannel({ channel: channel.name, type: "for_channel_with_person" }))
          .then((res) => {
            const newChannel = Object.values(res.channel)[0];
            form.change(inputName, [...(inputValue || []), getNameForTag(newChannel, res.person)]);
          })
          .catch() // todo how do we display say a phone number invalid error?
          .finally(() => setInputAttributes({}));
      }
    },
    [auth.organization?.id, dispatch, form, online]
  );

  const generateField = useCallback(
    (name, placeholder) => (
      <Field
        allowNew
        name={name}
        component={TagInput}
        placeholder={placeholder}
        suggestions={suggestions}
        handleAddition={onHandleAddition}
        inputAttributes={inputAttributes}
        getSuggestions={debounceHandleChannelSearch}
      />
    ),
    [suggestions, inputAttributes, onHandleAddition, debounceHandleChannelSearch]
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
              getSuggestions={debounceHandleSourceSearch}
            />
          </div>
        </div>
      )}
      {showChannel && (
        <>
          <div className="email-details-input-group">
            <label htmlFor="email-to" className="email-to">
              To:
            </label>

            <div className="recipient-tag-wrapper">{generateField("channel", "Recipient(s): ")}</div>
            <div className="additional-recipient-options">
              <a onClick={onCcClick} className="additional-recipient-option">
                Cc
              </a>
              <a onClick={onBccClick} className="additional-recipient-option">
                Bcc
              </a>
            </div>
          </div>
          {openCc && (
            <div className="email-details-input-group">
              <label htmlFor="email-cc" className="email-cc">
                Cc:
              </label>
              <div className="recipient-tag-wrapper">{generateField("cc", "")}</div>
            </div>
          )}
          {openBcc && (
            <div className="email-details-input-group">
              <label htmlFor="email-cc" className="email-cc">
                Bcc:
              </label>
              <div className="recipient-tag-wrapper">{generateField("bcc", "")}</div>
            </div>
          )}
        </>
      )}
    </>
  );
};

EmailFields.defaultProps = {
  disabled: false,
  showSource: true,
  showChannel: true,
  sourceParams: undefined,
  channelParams: undefined,
  initialValues: undefined
};

EmailFields.propTypes = {
  disabled: PropTypes.bool,
  showSource: PropTypes.bool,
  showChannel: PropTypes.bool,
  online: PropTypes.bool.isRequired,
  sourceParams: PropTypes.instanceOf(Object),
  channelParams: PropTypes.instanceOf(Object),
  initialValues: PropTypes.instanceOf(Object),
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default EmailFields;
