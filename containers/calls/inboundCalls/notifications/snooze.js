import PropTypes from "prop-types";
import { useState } from "react";

import { SNOOZE_CALL } from "../../../../constants/calls";
import DatePicker from "../../../../components/inputs/datePicker";

const options = [
  { label: "In 5 mins", value: 5 },
  { label: "In 10 mins", value: 10 },
  { label: "In 15 mins", value: 15 },
  { label: "In 1 hour", value: 60 }
];

const Snooze = ({ call, busy, online, handleCallResponse }) => {
  const [callbackAt, setCallbackAt] = useState(undefined);

  const snooze = (value) => {
    if (!online || busy) return;

    if (value || callbackAt) {
      handleCallResponse(SNOOZE_CALL, call.call_id, {
        due_in: value,
        callback_at: callbackAt
      });
    }
  };

  const toggleCallbackAt = () => {
    if (callbackAt === undefined) {
      setCallbackAt("");
    } else {
      setCallbackAt(undefined);
    }
  };

  const onChange = (value) => {
    setCallbackAt(value[0]);
  };

  return (
    <div className="notification-slide-down">
      <div
        role="menu"
        className="dropdown-menu assign-conversation is-dark is-opened"
      >
        <div className="dropdown-content">
          <div className="dropdown-menu-body">
            <div className="dropdown-item head">Snooze</div>
            {callbackAt === undefined ? (
              <>
                {options.map((option) => (
                  <a
                    key={option.value}
                    className="dropdown-item spaced"
                    onClick={() => snooze(option.value)}
                  >
                    {option.label}
                  </a>
                ))}
                <a
                  onClick={toggleCallbackAt}
                  className="dropdown-item custom-trigger spaced"
                >
                  <b>
                    <i className="fa fa-clock" />
                    &nbsp;Custom time
                  </b>
                </a>
              </>
            ) : (
              <>
                <div className="dropdown-item input-group spaced">
                  <DatePicker
                    withTime
                    value={callbackAt}
                    onChange={onChange}
                    placeholder="Select custom time..."
                    className="select-option time-input"
                  />
                </div>
                <div className="dropdown-item btns">
                  <div className="buttons">
                    <button
                      type="button"
                      onClick={toggleCallbackAt}
                      className="button is-small is-outlined is-rounded is-fullwidth"
                    >
                      <b>Cancel</b>
                    </button>
                    <button
                      type="button"
                      onClick={() => snooze()}
                      disabled={!online || !callbackAt}
                      className="button is-small is-rounded is-fullwidth"
                    >
                      <b>Snooze</b>
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

Snooze.propTypes = {
  busy: PropTypes.bool.isRequired,
  online: PropTypes.bool.isRequired,
  handleCallResponse: PropTypes.func.isRequired,
  call: PropTypes.instanceOf(Object).isRequired
};

export default Snooze;
