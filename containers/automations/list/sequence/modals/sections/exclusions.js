import PropTypes from "prop-types";

import SuspenseComponent from "../../../../../../components/suspense";
import Exclusions from "../../../../../../components/skeletons/sequences/exclusions";
import useSequenceExclusions from "../../../../../../components/hooks/sequences/useSequenceExclusions";

const Component = ({ auth, online, nextStep, sequenceId, onCloseModal, exclusionsAllowed }) => {
  const { data, vocab, busyObjects, renderExclusions } = useSequenceExclusions({
    auth,
    online,
    sequenceId,
    exclusionsAllowed
  });

  return (
    <>
      <div className="relay-modal-body form-body">
        <div className="unlink-template-notification inline">
          <div className="unlink-msg-wrapper">
            <p>
              {`Use Exclusions to stay organized and avoid multiple outreaches to
      ${vocab} already in a different sequence, ${vocab} who have
      already received this sequence, or ${vocab} on the "do not
      contact" list. You have the option to override exclusions and keep
      the ${vocab} in this sequence.`}
            </p>
          </div>
        </div>
        <SuspenseComponent hasData auth={auth} data={data} skeleton={Exclusions} component={renderExclusions} />
      </div>

      <footer className="relay-modal-footer">
        <button type="button" onClick={onCloseModal} className="button is-outlined">
          Cancel
        </button>
        <button
          type="button"
          onClick={nextStep}
          className="button is-link"
          disabled={Object.keys(busyObjects).length > 0}
        >
          Continue
        </button>
      </footer>
    </>
  );
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  nextStep: PropTypes.func.isRequired,
  sequenceId: PropTypes.number.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  exclusionsAllowed: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Component;
