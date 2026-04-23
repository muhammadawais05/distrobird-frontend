import dayjs from "dayjs";
import PropTypes from "prop-types";
import { useState } from "react";

import Dropdown from "../../../../../../components/dropdowns/dropdown";
import DatePicker from "../../../../../../components/inputs/datePicker";

const OPTIONS = {
  inline: true,
  minDate: "today"
};

const Component = ({ disabled, onSubmit }) => {
  const [sendAt, setSendAt] = useState();
  const [openDate, setOpenDate] = useState(false);

  const [sendAtDisplay, setSendAtDisplay] = useState();
  const [selectedDate, setSelectedDate] = useState(() => new Date());

  const onSend = () => onSubmit(sendAt ? { send_at: sendAt } : {});

  const getLink = (at, display, closeDropdown) => {
    const isActive = sendAt === at;
    return (
      <a
        onClick={() => {
          setSendAt(at);
          setSendAtDisplay(display.toLowerCase());
          closeDropdown();
        }}
        className={`dropdown-item${isActive ? " is-active" : ""}`}
      >
        <div className="level">
          <div className="level-left">
            <div className="level-item">{display}</div>
          </div>
          {isActive && (
            <div className="level-right">
              <div className="level-item">
                <i className="fas fa-check fa-sm" />
              </div>
            </div>
          )}
        </div>
      </a>
    );
  };

  const onDateChange = (date) => {
    setSelectedDate(date);
    const newDate = dayjs(date[0]);
    setSendAt(newDate.format("YYYY-MM-DD HH-mm-ss"));
    setSendAtDisplay(`at ${newDate.format("h:mma ddd, MMM D YYYY")}`);
  };

  return (
    <div className="level-item send-btn-group">
      <div className="dropdown is-up">
        <button
          type="button"
          onClick={onSend}
          disabled={disabled}
          aria-haspopup="true"
          aria-controls="dropdown-menu3"
          className="button is-link dropdown-trigger send-trigger"
        >
          Send {sendAtDisplay === "now" ? undefined : sendAtDisplay}
        </button>
      </div>
      <div className="dropdown is-up">
        <Dropdown
          closeCallback={() => setOpenDate(false)}
          Trigger={({ onClick }) => (
            <button
              type="button"
              onClick={onClick}
              disabled={disabled}
              aria-haspopup="true"
              aria-controls="dropdown-menu3"
              className="button is-link dropdown-trigger send-options"
            >
              <span className="icon is-small">
                <i className="fas fa-angle-up" aria-hidden="true" />
              </span>
            </button>
          )}
          Child={({ closeDropdown }) => {
            const isDateActive = sendAt?.includes("-");
            return (
              <div className="dropdown-content">
                {getLink("1_hour", "In 1 hour", closeDropdown)}
                {getLink("2_hours", "In 2 hours", closeDropdown)}
                {getLink("1_day", "In 1 day", closeDropdown)}
                {getLink("1_week", "In 1 week", closeDropdown)}
                <a
                  onClick={() => setOpenDate(!openDate)}
                  className={`dropdown-item${isDateActive ? " is-active" : ""}`}
                >
                  <div className="level">
                    <div className="level-left">
                      <div className="level-item">Custom date</div>
                    </div>
                    {isDateActive && (
                      <div className="level-right">
                        <div className="level-item">
                          <i className="fas fa-check fa-sm" />
                        </div>
                      </div>
                    )}
                  </div>
                </a>
                {openDate && (
                  <div className="dropdown-menu send-custom-date right is-opened">
                    <div className="dropdown-content">
                      {/* // todo add validation */}
                      <DatePicker withTime options={OPTIONS} value={selectedDate} onChange={onDateChange} />
                    </div>
                  </div>
                )}
                {getLink(undefined, "Now", closeDropdown)}
              </div>
            );
          }}
          contentWrapperClassName="dropdown-menu sm-filter-options right is-opened"
        />
      </div>
    </div>
  );
};

Component.propTypes = {
  disabled: PropTypes.bool.isRequired,
  onSubmit: PropTypes.func.isRequired
};

export default Component;
