import PropTypes from "prop-types";
import { connect } from "react-redux";

import Image from "../../../../../components/image";
import avatar1Image from "../../../../../public/images/avatar1.jpg";
import updatePrompt from "../../../../../actions/prompt/updatePrompt";
import generalNotification from "../../../../../lib/notifications/general";
import { omitObjectKey, dispatchOtherReplay } from "../../../../../lib/object";
import { openToastr } from "../../../../../reducers/toastrBox/toastrBoxReducer";
import updateStatus from "../../../../../actions/sequenceExclusionAudiences/updateStatus";

const Component = ({
  auth,
  email,
  online,
  person,
  openToastr,
  phoneNumber,
  busyObjects,
  updateStatus,
  updatePrompt,
  setBusyObjects,
  sequenceAudience,
  exclusionsAllowed,
  setSequenceAudiences,
  sequenceExclusionAudience
}) => {
  const name = person.attributes.full_name || "Unknown";
  const key = `sequenceExclusionAudience-${sequenceExclusionAudience.id}`;

  const handleExclusionAudienceStatus = () => {
    if (!online || !auth.organization?.id) return undefined;

    setBusyObjects({ ...busyObjects, [key]: true });
    dispatchOtherReplay(handleExclusionAudienceStatus);

    return updateStatus({
      id: sequenceExclusionAudience.id,
      excluded: !sequenceAudience.attributes.excluded
    })
      .then((res) => {
        openToastr(
          generalNotification({
            resource: "sequences",
            notificationText: "Audience exclusion status updated successfully"
          })
        );
        setSequenceAudiences(res.sequence_audience);
        updatePrompt({ open: false });
      })
      .finally(() => setBusyObjects(omitObjectKey(busyObjects, key)));
  };

  const onClick = () => {
    if (sequenceAudience.attributes.excluded && sequenceAudience.attributes.sequence_exclusion_audiences_count > 1) {
      updatePrompt({
        open: true,
        declineText: "Back",
        confirmText: "Continue",
        headerText: "Exclusions",
        callback: handleExclusionAudienceStatus,
        disableWith: online ? undefined : "Continue",
        message: `${name} appears in multiple exclusions`
      });
    } else {
      handleExclusionAudienceStatus(false);
    }
  };

  return (
    <div className="exclusions-block-row">
      <div className="exclusions-block-column">
        <div className="customer-group">
          <Image alt="customer avatar" className="customer-avatar" src={avatar1Image} />
          <p className="customer-name">{name}</p>
        </div>
      </div>
      <div className="exclusions-block-column">{email?.attributes.channel || phoneNumber?.attributes.channel}</div>
      <div className="exclusions-block-column">
        <div className={`exclusions-label ${sequenceAudience.attributes.excluded ? "excluded" : "included"}`}>
          {sequenceAudience.attributes.excluded ? "excluded" : "included"}
        </div>
      </div>
      <div className="exclusions-block-column">
        <button
          type="button"
          onClick={onClick}
          disabled={!online || !!busyObjects[key] || !exclusionsAllowed}
          className={`button is-small is-outlined has-caps${busyObjects[key] ? " is-loading-custom" : ""}`}
        >
          {sequenceAudience.attributes.excluded ? "Include" : "Exclude"}
        </button>
      </div>
    </div>
  );
};

Component.defaultProps = {
  email: undefined,
  phoneNumber: undefined
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  email: PropTypes.instanceOf(Object),
  openToastr: PropTypes.func.isRequired,
  updateStatus: PropTypes.func.isRequired,
  updatePrompt: PropTypes.func.isRequired,
  phoneNumber: PropTypes.instanceOf(Object),
  setBusyObjects: PropTypes.func.isRequired,
  exclusionsAllowed: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  person: PropTypes.instanceOf(Object).isRequired,
  setSequenceAudiences: PropTypes.func.isRequired,
  busyObjects: PropTypes.instanceOf(Object).isRequired,
  sequenceAudience: PropTypes.instanceOf(Object).isRequired,
  sequenceExclusionAudience: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, {
  openToastr,
  updatePrompt,
  updateStatus
})(Component);
