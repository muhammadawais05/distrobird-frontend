import PropTypes from "prop-types";
import { useState } from "react";
import { REJECT_CALL } from "../../../../constants/calls";

const messages = [
  "Sorry, I can’t talk now",
  "I’ll call you later",
  "Can I call you later?"
];

const Textback = ({ call, busy, online, handleCallResponse }) => {
  const [customMessage, setCustomMessage] = useState(undefined);

  const send = (message) => {
    if (!online || busy) return;

    if (message || customMessage) {
      handleCallResponse(REJECT_CALL, call.call_id, {
        message: message || customMessage
      });
    }
  };

  const toggleCustomMessage = () => {
    if (customMessage === undefined) {
      setCustomMessage("");
    } else {
      setCustomMessage(undefined);
    }
  };

  return (
    <div className="notification-slide-down">
      <div
        role="menu"
        className="dropdown-menu assign-conversation is-dark is-opened"
      >
        <div className="dropdown-content">
          <div className="dropdown-menu-body">
            <div className="dropdown-item head">Respond with</div>
            {customMessage === undefined ? (
              <>
                {messages.map((message) => (
                  <a
                    key={message}
                    onClick={() => send(message)}
                    className="dropdown-item spaced"
                  >
                    {message}
                  </a>
                ))}
                <a
                  onClick={toggleCustomMessage}
                  className="dropdown-item custom-trigger spaced"
                >
                  Custom message...
                </a>
              </>
            ) : (
              <>
                <div className="dropdown-item input-group spaced">
                  <textarea
                    maxLength="150"
                    value={customMessage}
                    className="input-textarea"
                    onChange={(e) => {
                      if (e.target.value.length <= 150) {
                        setCustomMessage(e.target.value);
                      }
                    }}
                  />
                </div>
                <div className="dropdown-item btns">
                  <div className="buttons">
                    <button
                      type="button"
                      onClick={toggleCustomMessage}
                      className="button is-small is-outlined is-rounded is-fullwidth"
                    >
                      <b>Cancel</b>
                    </button>
                    <button
                      type="button"
                      onClick={() => send()}
                      disabled={!online || !customMessage.length}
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

Textback.propTypes = {
  busy: PropTypes.bool.isRequired,
  online: PropTypes.bool.isRequired,
  handleCallResponse: PropTypes.func.isRequired,
  call: PropTypes.instanceOf(Object).isRequired
};

export default Textback;
