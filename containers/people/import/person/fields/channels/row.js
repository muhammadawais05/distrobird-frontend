import PropTypes from "prop-types";
import { Field } from "react-final-form";

import Checkbox from "../../../../../../components/inputs/checkbox";

const Component = ({
  channel,
  onRemoveChannel,
  defaultChannelId,
  setDefaultChannelId
}) => {
  const onChange = event => {
    const checked = event.target.checked;
    if (checked) setDefaultChannelId(channel.id);
    else if (channel.id === defaultChannelId) setDefaultChannelId();
  };

  return (
    <div className="relay-modal-list charge-list input-group">
      <div className="relay-modal-list-details">
        <h6 className="relay-modal-list-title">
          {channel.attributes.data["national_format"] ||
            channel.attributes.channel}
        </h6>
        <div className="relay-modal-list-info-wrapper">
          <div className="relay-modal-list-info">
            <div className="checkbox-group ">
              <Field
                type="checkbox"
                onChange={onChange}
                className="checkbox"
                component={Checkbox}
                labelclassname="checkbox-label"
                name={`is_default_${channel.id}`}
                checked={defaultChannelId === channel.id}
                label={`Set as primary ${
                  channel.attributes.channel_type === "email"
                    ? "email address"
                    : "phone number"
                }`}
              />
            </div>
          </div>
        </div>
      </div>
      <div
        className="delete-entry"
        onClick={() => onRemoveChannel(channel.id)}
      ></div>
    </div>
  );
};

Component.defaultProps = {
  defaultChannelId: undefined
};

Component.propTypes = {
  defaultChannelId: PropTypes.string,
  onRemoveChannel: PropTypes.func.isRequired,
  setDefaultChannelId: PropTypes.func.isRequired,
  channel: PropTypes.instanceOf(Object).isRequired
};

export default Component;
