import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useRef, useMemo, useState, useEffect, useCallback } from "react";

import EmailField from "../../../../fields/email";
import PhoneNumberField from "../../../../fields/phoneNumber";
import { FORM_WITH_VALUES } from "../../../../../../config/form";
import createDnc from "../../../../../../actions/dncs/createDnc";
import destroyDnc from "../../../../../../actions/dncs/destroyDnc";
import PhoneZone from "../../../../../../components/hotZones/phone";
import EmailZone from "../../../../../../components/hotZones/email";
import updateChannel from "../../../../../../actions/channels/updateChannel";
import { parse422Errors, dispatchOtherReplay } from "../../../../../../lib/object";
import updateChannelDefault from "../../../../../../actions/channels/updateChannelDefault";

const Component = ({
  dnc,
  auth,
  _index,
  online,
  channel,
  canEdit,
  person_id,
  createDnc,
  destroyDnc,
  mutateDncs,
  modifyDncs,
  updateChannel,
  updateResource,
  mutateChannels,
  updateChannelDefault
}) => {
  const submitRef = useRef();
  const submitType = useRef();

  const initialValues = useMemo(
    () => ({
      channel: channel.attributes.data["national_format"] || channel.attributes.channel
    }),
    [channel]
  );

  const isEmail = channel.attributes.channel_type === "email";

  const Zone = isEmail ? EmailZone : PhoneZone;

  const label = `${isEmail ? "Email" : "Phone"} ${_index}`;

  const [error, setError] = useState();
  const [openEdit, setOpenEdit] = useState(false);
  const [isAsyncValidating, setIsAsyncValidating] = useState(false);

  useEffect(() => {
    if (openEdit) setOpenEdit(canEdit);
  }, [canEdit, openEdit]);

  const onAttrEditClick = () => setOpenEdit(true);

  const setIsAsyncValidatingChannel = useCallback(
    (validating) => {
      if (isAsyncValidating !== validating) setIsAsyncValidating(validating);
    },
    [isAsyncValidating]
  );

  const updateValue = useCallback(
    (values) => {
      dispatchOtherReplay(updateValue, values);
      return updateChannel({ id: channel.id, ...values }).then(({ channel }) => {
        if (channel.attributes.is_default) updateResource({ channel }, false);
        mutateChannels({ channel });
      });
    },
    [channel.id, mutateChannels, updateChannel, updateResource]
  );

  const setAsDefault = useCallback(
    (id) => {
      dispatchOtherReplay(setAsDefault, id);

      return updateChannelDefault(id).then((res) => {
        // TODO: fix clearbit data id ... serialize clearbit data
        updateResource(res, false);
        mutateChannels({ channel: res.channel });
      });
    },
    [mutateChannels, updateChannelDefault, updateResource]
  );

  const addToDnc = useCallback(
    (values) => {
      dispatchOtherReplay(addToDnc, values);
      return createDnc(values).then((response) => {
        mutateDncs(response);
      });
    },
    [createDnc, mutateDncs]
  );

  const removeFromDnc = useCallback(
    (values) => {
      dispatchOtherReplay(removeFromDnc, values);
      return destroyDnc(values).then((response) => {
        response?.dnc ? mutateDncs(response) : modifyDncs("dnc", values.id);
      });
    },
    [destroyDnc, modifyDncs, mutateDncs]
  );

  const onSubmitClick = (type) => {
    submitType.current = type;
    submitRef.current();
  };

  const onSubmit = useCallback(
    (values) => {
      if (!online || !auth.organization?.id) return;

      let action;
      if (submitType.current === "value") {
        action = updateValue(values);
      } else if (submitType.current === "default") {
        action = setAsDefault(channel.id);
      } else {
        action =
          (submitType.current === "for_dnc" && dnc?.incoming) ||
          (submitType.current === "for_blocklist" && dnc?.outgoing)
            ? removeFromDnc({ id: dnc.id, type: submitType.current })
            : addToDnc({
                blockables: [channel.attributes.channel],
                type: submitType.current
              });
      }

      return action.then(() => setOpenEdit(false)).catch((error) => parse422Errors(error, setError));
    },
    [
      online,
      dnc?.id,
      addToDnc,
      channel.id,
      updateValue,
      setAsDefault,
      removeFromDnc,
      dnc?.incoming,
      dnc?.outgoing,
      auth.organization?.id,
      channel.attributes.channel
    ]
  );

  const chooseField = (form, errors, values) => {
    return isEmail ? (
      <EmailField
        auth={auth}
        form={form}
        errors={errors}
        online={online}
        values={values}
        currentEmail={initialValues.channel}
        setIsAsyncValidating={setIsAsyncValidatingChannel}
      />
    ) : (
      <PhoneNumberField
        auth={auth}
        form={form}
        errors={errors}
        online={online}
        values={values}
        currentPhoneNumber={initialValues.channel}
        setIsAsyncValidating={setIsAsyncValidatingChannel}
      />
    );
  };

  const renderForm = () => (
    <div className="input-group">
      <Form
        onSubmit={onSubmit}
        initialValues={initialValues}
        subscription={FORM_WITH_VALUES}
        render={({ form, errors, values, submitting, handleSubmit, hasValidationErrors }) => {
          submitRef.current = handleSubmit;

          const canSubmit = !submitting && !isAsyncValidating && !hasValidationErrors;
          const className = canSubmit ? "" : "disabled";
          const canSubmitActions = canSubmit && values.channel === channel.attributes.channel;
          const actionsClassName = canSubmitActions ? "" : "disabled";

          return (
            <form onSubmit={handleSubmit}>
              <label htmlFor="caller-address" className="input-label single-line">
                <div className="label-text">{label}</div>
                <p>
                  <a
                    className={className}
                    onClick={() => {
                      if (canSubmit) onSubmitClick("value");
                    }}
                  >
                    Save
                  </a>
                  {" • "}
                  <a
                    className="is-black"
                    onClick={() => {
                      if (!submitting || !isAsyncValidating) setOpenEdit(false);
                    }}
                    className={`is-black${submitting || isAsyncValidating ? " disabled" : ""}`}
                  >
                    Cancel
                  </a>
                </p>
              </label>
              {chooseField(form, errors, values)}
              {error?.detail && <p className="help is-danger">Error here {error.detail}</p>}
              <div className="input-desc-text">
                <p>
                  {!channel.attributes.is_default && (
                    <a
                      className={actionsClassName}
                      onClick={() => {
                        if (canSubmitActions) onSubmitClick("default");
                      }}
                    >
                      Set as primary
                    </a>
                  )}{" "}
                  {!channel.attributes.is_default && " • "}
                  <a
                    className={actionsClassName}
                    onClick={() => {
                      if (canSubmitActions) onSubmitClick("for_blocklist");
                    }}
                  >
                    {dnc?.incoming ? "Unblock" : "Block"}
                  </a>
                  {" • "}{" "}
                  <a
                    className={actionsClassName}
                    onClick={() => {
                      if (canSubmitActions) onSubmitClick("for_dnc");
                    }}
                  >
                    {dnc?.outgoing ? "Remove from DNC" : "Add to DNC"}
                  </a>
                </p>
              </div>
            </form>
          );
        }}
      />
    </div>
  );

  const getDncTag = (tag) => <span className="dnc-tag">{tag}</span>;

  return (
    <>
      {openEdit ? (
        renderForm()
      ) : (
        <div className={`user-info-block${dnc?.outgoing || dnc?.incoming ? " has-labels" : ""}`}>
          <div className="user-info-head">
            <b>{label}</b>
            {dnc?.outgoing && getDncTag("DNC")}
            {dnc?.incoming && getDncTag("Blocked")}
          </div>
          <div className="user-info-group">
            <div className="user-info">
              <Zone person_id={person_id} channel={channel.attributes.channel}>
                <a>{channel.attributes.channel}</a>
              </Zone>
            </div>
            {canEdit && (
              <a onClick={onAttrEditClick} className="info-action for-load-more">
                <b>Edit</b>
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
};

Component.defaultProps = {
  _index: "",
  dnc: undefined
};

Component.propTypes = {
  _index: PropTypes.string,
  dnc: PropTypes.instanceOf(Object),
  online: PropTypes.bool.isRequired,
  canEdit: PropTypes.bool.isRequired,
  createDnc: PropTypes.func.isRequired,
  mutateDncs: PropTypes.func.isRequired,
  modifyDncs: PropTypes.func.isRequired,
  destroyDnc: PropTypes.func.isRequired,
  person_id: PropTypes.string.isRequired,
  updateChannel: PropTypes.func.isRequired,
  updateResource: PropTypes.func.isRequired,
  mutateChannels: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  updateChannelDefault: PropTypes.func.isRequired,
  channel: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  createDnc,
  destroyDnc,
  updateChannel,
  updateChannelDefault
})(Component);
