import PropTypes from "prop-types";

import useSequencePermission from "../../../components/hooks/sequences/useSequencePermission";

const ActionsBar = ({ auth, sequence, openSlideOut, hasSequenceItem }) => {
  const step = hasSequenceItem ? 2 : 0;

  const { smsAllowed, callAllowed, emailAllowed, renderUpgradeTrigger } = useSequencePermission({ auth, sequence });

  return sequence ? (
    <section className="actions-bar">
      <div className="actions-bar-bg">
        <div className="level">
          <div className="level-left">
            <div className="level-item">
              <button
                type="button"
                className="button is-rounded upgrade-dropdown"
                onClick={() => {
                  if (callAllowed) openSlideOut("Call", step);
                }}
              >
                Add call step
                {!callAllowed && renderUpgradeTrigger("call")}
              </button>
            </div>
            <div className="level-item">
              <button
                type="button"
                className="button is-rounded upgrade-dropdown"
                onClick={() => {
                  if (emailAllowed) openSlideOut("Email", step);
                }}
              >
                Add email step
                {!emailAllowed && renderUpgradeTrigger("email")}
              </button>
            </div>
            <div className="level-item">
              <button
                type="button"
                className="button is-rounded upgrade-dropdown"
                onClick={() => {
                  if (smsAllowed) openSlideOut("SMS", step);
                }}
              >
                Add SMS step
                {!smsAllowed && renderUpgradeTrigger("sms")}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  ) : null;
};

ActionsBar.defaultProps = {
  sequence: undefined
};

ActionsBar.propTypes = {
  sequence: PropTypes.instanceOf(Object),
  openSlideOut: PropTypes.func.isRequired,
  hasSequenceItem: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default ActionsBar;
