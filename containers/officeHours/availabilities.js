import PropTypes from "prop-types";

import {
  daysOfWeek,
  parseOfficeHours
} from "../../lib/resourceUtil/officeHours";

const days = Object.keys(daysOfWeek);

const toTimeString12hr = (timeString) => {
  const date = new Date();
  const timeStringSplit = timeString.split(":");
  date.setHours(timeStringSplit[0]);
  date.setMinutes(timeStringSplit[1]);
  const timeString12hr = date.toLocaleTimeString(
    {},
    { hour12: true, hour: "numeric", minute: "numeric" }
  );
  return timeString12hr.split(" ").join("");
};

const Availabilities = ({ officeHours }) => {
  const attributes = parseOfficeHours(officeHours, false);

  return (
    <div className="settings-input-derived-list">
      <h6 className="settings-input-derived-list-title">Availability</h6>
      <div className="settings-list-outer-wrapper">
        <div className="settings-time-list">
          {days.map((day) => (
            <div key={day} className="settings-time-list-item">
              {attributes[day].length ? (
                <>
                  <span className="settings-time-key">{`${daysOfWeek[day]}: `}</span>
                  {attributes[day].map((timeBlock, idx) => (
                    <span key={idx} className="settings-time-value">
                      {`${toTimeString12hr(
                        timeBlock.from
                      )} to ${toTimeString12hr(timeBlock.to)}`}
                      {idx < attributes[day].length - 1 && <b>{" | "}</b>}
                    </span>
                  ))}
                </>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

Availabilities.defaultProps = {
  officeHours: undefined
};

Availabilities.propTypes = {
  officeHours: PropTypes.instanceOf(Array)
};

export default Availabilities;
