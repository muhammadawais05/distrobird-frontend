import { useMemo } from "react";
import pluralize from "pluralize";
import PropTypes from "prop-types";

import { orgVocab } from "../../../../lib/resourceUtil/organization";

const Details = ({ auth, person, channel, sequence, telnyxCall, sequenceItem, callCampaign }) => {
  const vocabulary = useMemo(() => orgVocab(auth).contacts || "person", [auth]);

  return (
    <div className="floating-dialer-ex-left">
      <h3>{`${sequence.attributes.name} - ${sequenceItem.attributes.title}`}</h3>
      <div className="floating-dialer-ex-info">
        <span className="floating-tag">
          <b>{`${pluralize(vocabulary.toLowerCase(), callCampaign.attributes.entered_count, true)} to go`}</b>
        </span>
        {!telnyxCall && (
          <span className="floating-dialer-ex-info-inner">
            <b>{person.attributes.full_name || "Unknown"} —</b>{" "}
            {channel.attributes.data?.national_format || channel.attributes.channel}
          </span>
        )}
      </div>
    </div>
  );
};

Details.defaultProps = {
  telnyxCall: undefined
};

Details.propTypes = {
  telnyxCall: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  person: PropTypes.instanceOf(Object).isRequired,
  channel: PropTypes.instanceOf(Object).isRequired,
  sequence: PropTypes.instanceOf(Object).isRequired,
  sequenceItem: PropTypes.instanceOf(Object).isRequired,
  callCampaign: PropTypes.instanceOf(Object).isRequired
};

export default Details;
