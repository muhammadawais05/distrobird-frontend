import Link from "next/link";
import PropTypes from "prop-types";
import { useCallback } from "react";

import getPath from "../../../config/url";
import getModel from "../../../config/modelMap";
import Checkbox from "../../../components/inputs/checkbox";
import { connectionStatuses } from "../../../lib/callUtil";
import { getImageOrIcon } from "../../../lib/resourceUtil/people";
import useContactDialer from "../../../components/hooks/people/useContactDialer";
import { formatTableDate, formatTableTime, formatTableDuration } from "../../../lib/dateUtil";

const OutboundCallRow = ({
  auth,
  call,
  index,
  member,
  person,
  callable,
  selectAll,
  conference,
  viewDetails,
  phoneNumber,
  clearbitData,
  checkedItems,
  callDisposition,
  handleSelectConference,
  toggleShowPersonSlideout
}) => {
  const openPersonSlideout = useCallback(
    () => toggleShowPersonSlideout(person.id),
    [person.id, toggleShowPersonSlideout]
  );

  const { renderContactDialer } = useContactDialer({
    phoneNumberCountry: phoneNumber.attributes.country,
    phoneNumber: phoneNumber.attributes.channel
  });

  return (
    <div className={`table-row${checkedItems.get(conference.id) ? " selected" : ""}`}>
      <div className="table-cell" onClick={(event) => event.stopPropagation()}>
        <Checkbox
          _index={index}
          name={conference.id}
          onChange={handleSelectConference}
          checked={checkedItems.get(conference.id) || selectAll}
        />
      </div>
      <div className="table-cell">
        <div className="table-contact-group">
          {getImageOrIcon({
            initial: callable.attributes.name[0],
            colorCode: callable.attributes.color_code,
            imageUrl: callable.attributes.profile_picture_thumbnail
          })}
          <Link
            {...getPath(conference.attributes.callable_type === getModel("member") ? "showMemberPath" : "teamPath", {
              id: callable.id,
              organization_id: auth.organization.attributes.slug
            })}
          >
            <a className="table-contact-name">{callable.attributes.name}</a>
          </Link>
        </div>
      </div>
      <div className="table-cell">
        <div className="table-contact-group">
          {getImageOrIcon({
            colorCode: person.attributes.color_code,
            initial: person.attributes.full_name?.[0],
            imageUrl: clearbitData?.attributes?.email_data?.avatar
          })}
          <a onClick={openPersonSlideout} className="table-contact-name">
            {person.attributes.full_name || phoneNumber.attributes.channel}
          </a>
        </div>
      </div>
      {renderContactDialer()}
      <div className="table-cell">
        {member ? (
          <div className="table-contact-group">
            {getImageOrIcon({
              initial: member.attributes.name[0],
              colorCode: member.attributes.color_code,
              imageUrl: member.attributes.profile_picture_thumbnail
            })}
            <Link
              {...getPath("showMemberPath", {
                id: member.id,
                organization_id: auth.organization.attributes.slug
              })}
            >
              <a className="table-contact-name">{member.attributes.name}</a>
            </Link>
          </div>
        ) : (
          "--"
        )}
      </div>
      <div className="table-cell">{formatTableDate(conference.attributes.created_at)}</div>
      <div className="table-cell">{formatTableTime(conference.attributes.created_at)}</div>
      <div className="table-cell">
        <button type="button" className="button is-small is-outlined" onClick={() => viewDetails(conference.id)}>
          View details
        </button>
      </div>
      <div className="table-cell">{connectionStatuses[conference.attributes.connection] || "--"}</div>
      <div className="table-cell">{callDisposition?.attributes?.disposition || "--"}</div>
      <div className="table-cell">
        {conference.attributes.status === "is_completed" ? formatTableDuration(call.attributes.duration) : "Live"}
      </div>
    </div>
  );
};

OutboundCallRow.defaultProps = {
  member: undefined,
  clearbitData: undefined,
  callDisposition: undefined
};

OutboundCallRow.propTypes = {
  index: PropTypes.number.isRequired,
  selectAll: PropTypes.bool.isRequired,
  member: PropTypes.instanceOf(Object),
  viewDetails: PropTypes.func.isRequired,
  clearbitData: PropTypes.instanceOf(Object),
  callDisposition: PropTypes.instanceOf(Object),
  call: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  person: PropTypes.instanceOf(Object).isRequired,
  callable: PropTypes.instanceOf(Object).isRequired,
  handleSelectConference: PropTypes.func.isRequired,
  checkedItems: PropTypes.instanceOf(Map).isRequired,
  conference: PropTypes.instanceOf(Object).isRequired,
  toggleShowPersonSlideout: PropTypes.func.isRequired,
  phoneNumber: PropTypes.instanceOf(Object).isRequired
};

export default OutboundCallRow;
