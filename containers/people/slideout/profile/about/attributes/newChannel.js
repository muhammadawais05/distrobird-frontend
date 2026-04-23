import PropTypes from "prop-types";
import { connect } from "react-redux";
import { Form } from "react-final-form";
import { useCallback, useState } from "react";

import { FORM_WITH_VALUES } from "../../../../../../config/form";
import ChannelField from "../../../../import/person/fields/channels/field";
import createChannel from "../../../../../../actions/channels/createChannel";
import { parse422Errors, dispatchOtherReplay } from "../../../../../../lib/object";

const Component = ({ auth, online, resource, createChannel, updateResource, mutateChannels, setShowAddChannel }) => {
  const [error, setError] = useState();
  const [isAsyncValidating, setIsAsyncValidating] = useState(false);

  const setIsAsyncValidatingChannel = (validating) => {
    if (isAsyncValidating !== validating) setIsAsyncValidating(validating);
  };

  const onSubmit = useCallback(
    (values) => {
      if (!online && !auth.organization?.id) return;

      dispatchOtherReplay(onSubmit, values);

      return createChannel({ person_id: resource.id, ...values })
        .then((res) => {
          // TODO: fix clearbit data id .. need to serialize this actually
          if (Object.values(res.channel)[0].attributes.is_default) updateResource(res, false);
          mutateChannels({ channel: res.channel });
          setShowAddChannel(false);
        })
        .catch((error) => parse422Errors(error, setError));
    },
    [online, resource.id, createChannel, mutateChannels, updateResource, setShowAddChannel, auth.organization?.id]
  );

  return (
    <div className="user-info-block custom-fields-wrapper input-group ">
      <Form
        onSubmit={onSubmit}
        subscription={FORM_WITH_VALUES}
        render={({ form, errors, values, submitting, handleSubmit, hasValidationErrors }) => {
          const cannotSubmit = !online || submitting || isAsyncValidating || hasValidationErrors;
          return (
            <form onSubmit={handleSubmit}>
              <ChannelField
                isStacked
                auth={auth}
                form={form}
                error={error}
                values={values}
                errors={errors}
                online={online}
                setError={setError}
                setIsAsyncValidatingChannel={setIsAsyncValidatingChannel}
              />
              <div className="input-sub-group slide-down">
                <a
                  onClick={() => {
                    if (!cannotSubmit) handleSubmit();
                  }}
                  className={`form-link addition${cannotSubmit ? " disabled" : ""}`}
                >
                  Save
                </a>
              </div>
            </form>
          );
        }}
      />
      <div role="presentation" className="delete-entry" onClick={() => setShowAddChannel(false)} />
    </div>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  createChannel: PropTypes.func.isRequired,
  updateResource: PropTypes.func.isRequired,
  mutateChannels: PropTypes.func.isRequired,
  setShowAddChannel: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  resource: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { createChannel })(Component);
