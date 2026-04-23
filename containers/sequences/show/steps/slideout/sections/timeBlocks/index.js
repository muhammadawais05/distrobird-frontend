import PropTypes from "prop-types";
import { connect } from "react-redux";
import Skeleton from "react-loading-skeleton";
import { useEffect, useState } from "react";

import AvailabilityOptions from "./availabilityOptions";
import TimeBlocks from "../../../../../../officeHours/timeBlocks";
import SuspenseComponent from "../../../../../../../components/suspense";
import { windowOptions } from "../../../../../../../lib/resourceUtil/campaign";
import showSequenceItem from "../../../../../../../actions/sequenceItems/showSequenceItem";

const TimeBlockWrapper = ({
  auth,
  online,
  errors,
  sequenceItem,
  setOfficeHour,
  tooltipContent,
  availabilityText,
  showSequenceItem
}) => {
  const [loading, setLoading] = useState(sequenceItem?.attributes?.window === windowOptions[1].value);

  useEffect(() => {
    if (online && loading && auth.organization?.id) {
      showSequenceItem({
        id: sequenceItem.id,
        type: "for_office_hour"
      })
        .then((response) => {
          if (response.office_hour) setOfficeHour(Object.values(response.office_hour));
        })
        .finally(() => setLoading(false));
    }
  }, [online, loading, setOfficeHour, sequenceItem?.id, showSequenceItem, auth.organization?.id]);

  const renderSkeleton = () => <Skeleton height={35} />;

  const renderComponent = () => (
    <TimeBlocks
      auth={auth}
      errors={errors}
      availabilityFieldName="window"
      tooltipContent={tooltipContent}
      renderOptions={AvailabilityOptions}
      availabilityOptions={windowOptions}
      availabilityText={availabilityText}
      specifyHoursText="Custom day and time"
      specificHoursOption={windowOptions[1]}
    />
  );

  return (
    <div className="input-group">
      <SuspenseComponent
        hasData
        auth={auth}
        skeleton={renderSkeleton}
        component={renderComponent}
        data={loading ? undefined : ""}
      />
    </div>
  );
};

TimeBlockWrapper.defaultProps = {
  sequenceItem: undefined
};

TimeBlockWrapper.propTypes = {
  online: PropTypes.bool.isRequired,
  setOfficeHour: PropTypes.func.isRequired,
  tooltipContent: PropTypes.string.isRequired,
  sequenceItem: PropTypes.instanceOf(Object),
  availabilityText: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  showSequenceItem: PropTypes.func.isRequired,
  errors: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { showSequenceItem })(TimeBlockWrapper);
