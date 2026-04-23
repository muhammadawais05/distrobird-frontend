import PropTypes from "prop-types";

import Checkbox from "../../../../components/inputs/checkbox";
import { formatTableDate, formatTableDateTime } from "../../../../lib/dateUtil";
import { getImageOrIcon, getPersonDefaultInfo } from "../../../../lib/resourceUtil/people";

const statusesMap = {
  paused: "Paused",
  active: "Active",
  exited_from_dashboard: "Exited",
  exited_from_completion: "Finished",
  exited_from_interaction: "Finished"
};
const statusesClass = {
  paused: "blue",
  active: "green",
  exited_from_dashboard: "blue",
  exited_from_completion: "grey",
  exited_from_interaction: "grey"
};

const TableRow = ({
  index,
  person,
  selectAll,
  checkedItems,
  clearbitData,
  onPersonSelect,
  defaultChannels,
  onCheckBoxChange,
  sequenceAudience,
  campaignInteraction,
  generateCustomAttrsData
}) => {
  const channelInfo = getPersonDefaultInfo(person, defaultChannels, clearbitData);

  return (
    <div className="table-row" key={sequenceAudience.id}>
      <div className="table-cell">
        <Checkbox
          _index={index}
          name={sequenceAudience.id}
          onChange={onCheckBoxChange}
          checked={checkedItems.get(sequenceAudience.id) || selectAll}
        />
      </div>
      <div className="table-cell">
        <div className="table-contact-group">
          {getImageOrIcon(channelInfo)}
          <a className="table-contact-name" onClick={() => onPersonSelect(person.id)}>
            {channelInfo.name || "Unknown"}
          </a>
        </div>
      </div>

      {channelInfo.email ? (
        <div className="table-cell">
          <span className="overflow-item">{channelInfo.email}</span>
        </div>
      ) : (
        <div className="table-cell">
          <span className="unknown-item">Unknown</span>
        </div>
      )}

      {channelInfo.phone_number ? (
        <div className="table-cell">
          <span className="overflow-item">{channelInfo.phone_number}</span>
        </div>
      ) : (
        <div className="table-cell">
          <span className="unknown-item">Unknown</span>
        </div>
      )}

      <div className="table-cell">{formatTableDate(sequenceAudience.attributes.created_at)}</div>
      <div className="table-cell">
        {sequenceAudience.attributes.step ? `Step ${sequenceAudience.attributes.step}` : "--"}
      </div>
      <div className="table-cell">
        {campaignInteraction
          ? formatTableDateTime(campaignInteraction.attributes.created_at, "h:mmA - MMM. D, YYYY")
          : "--"}
      </div>
      <div className="table-cell">
        <span className={`table-label ${statusesClass[[sequenceAudience.attributes.status]]}`}>
          {statusesMap[sequenceAudience.attributes.status]}
        </span>
      </div>

      {generateCustomAttrsData(person.attributes.custom_data)}
    </div>
  );
};

TableRow.defaultProps = {
  clearbitData: undefined,
  campaignInteraction: undefined
};

TableRow.propTypes = {
  index: PropTypes.number.isRequired,
  selectAll: PropTypes.bool.isRequired,
  onPersonSelect: PropTypes.func.isRequired,
  clearbitData: PropTypes.instanceOf(Object),
  onCheckBoxChange: PropTypes.func.isRequired,
  person: PropTypes.instanceOf(Object).isRequired,
  campaignInteraction: PropTypes.instanceOf(Object),
  generateCustomAttrsData: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  defaultChannels: PropTypes.instanceOf(Array).isRequired,
  sequenceAudience: PropTypes.instanceOf(Object).isRequired
};

export default TableRow;
