import PropTypes from "prop-types";
import { connect } from "react-redux";

import withCheckboxes from "../hocs/withCheckboxes";
import Checkbox from "../../components/inputs/checkbox";
import { getImageOrIcon } from "../../lib/resourceUtil/people";

const FIELDWITHOVERFLOWINDEXES = [1, 2, 6, 7, 10]; // attribute indexes with from FIELDLABEL

const TableRow = ({
  name,
  index,
  checked,
  attributes,
  FIELDVALUES,
  channelInfo,
  lastSiteVisit,
  companyDetails,
  onCheckBoxChange,
  displaySiteVisitorInfo
}) => {
  return (
    <div key={attributes.id} className={checked ? "table-row table-rows-style selected" : "table-row table-rows-style"}>
      <div className="table-cell">
        <Checkbox _index={index} checked={checked} name={attributes.id} onChange={onCheckBoxChange} />
      </div>

      {FIELDVALUES(name, attributes, lastSiteVisit, companyDetails).map((fieldValue, index) =>
        index === 0 ? (
          <div
            role="presentation"
            className="table-cell"
            key={`${attributes.id}_${fieldValue}_${index}`}
            onClick={() => displaySiteVisitorInfo(attributes.id)}
          >
            <div className="table-contact-group">
              {getImageOrIcon(channelInfo || { initial: name[0] })}
              <a className="table-contact-name">{fieldValue}</a>
            </div>
          </div>
        ) : (
          <div className="table-cell" key={`${attributes.id}_${fieldValue}_${index}`}>
            {FIELDWITHOVERFLOWINDEXES.includes(index) ? <div className="overflow-item">{fieldValue}</div> : fieldValue}
          </div>
        )
      )}
    </div>
  );
};

TableRow.defaultProps = {
  channelInfo: {},
  checked: false
};

TableRow.propTypes = {
  checked: PropTypes.bool,
  name: PropTypes.string.isRequired,
  index: PropTypes.number.isRequired,
  FIELDVALUES: PropTypes.func.isRequired,
  channelInfo: PropTypes.instanceOf(Object),
  onCheckBoxChange: PropTypes.func.isRequired,
  displaySiteVisitorInfo: PropTypes.func.isRequired,
  attributes: PropTypes.instanceOf(Object).isRequired,
  lastSiteVisit: PropTypes.instanceOf(Object).isRequired,
  companyDetails: PropTypes.instanceOf(Object).isRequired
};

export default withCheckboxes(connect(null, {})(TableRow));
