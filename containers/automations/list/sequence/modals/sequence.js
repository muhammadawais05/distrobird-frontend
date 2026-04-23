import PropTypes from "prop-types";
import { useState } from "react";

import Details from "./sections/details";
import Audiences from "./sections/audiences";
import Exclusions from "./sections/exclusions";
import Assignables from "./sections/assignables";
import useExclusionPermission from "../../../../../components/hooks/sequences/useExclusionsPermission";

const Component = ({ auth, online, onCloseModal, sequence, afterSave, setSequence }) => {
  const [step, setStep] = useState(1);

  const nextStep = () => setStep(step + 1);

  const getStepStatus = (stepVal) => {
    let str = "";
    if (step === stepVal) {
      str = " current";
    } else if (stepVal < step) {
      str = " done";
    }
    return str;
  };

  const { exclusionsAllowed, renderUpgradeTrigger } = useExclusionPermission({ auth });

  return (
    <>
      <div className="progress-nav-wrapper is-small">
        <div className={`progress-nav${getStepStatus(1)}`}>
          <div className="progress-nav-status">1</div>
          <div className="progress-nav-name">Details</div>
        </div>
        <div className={`progress-nav${getStepStatus(2)}`}>
          <div className="progress-nav-status">2</div>
          <div className="progress-nav-name">Audience</div>
        </div>
        <div className={`progress-nav${getStepStatus(3)} upgrade-dropdown`}>
          <div className="progress-nav-status">3</div>
          <div className="progress-nav-name">Exclusions</div>
          {!exclusionsAllowed && renderUpgradeTrigger()}
        </div>
        <div className={`progress-nav${getStepStatus(4)}`}>
          <div className="progress-nav-status">4</div>
          <div className="progress-nav-name">Members</div>
        </div>
      </div>

      {step === 1 && (
        <Details
          auth={auth}
          online={online}
          nextStep={nextStep}
          sequence={sequence}
          afterSave={afterSave}
          setSequence={setSequence}
          onCloseModal={onCloseModal}
        />
      )}
      {step === 2 && (
        <Audiences
          auth={auth}
          online={online}
          nextStep={nextStep}
          sequence={sequence}
          afterSave={afterSave}
          setSequence={setSequence}
          onCloseModal={onCloseModal}
        />
      )}
      {step === 3 && (
        <Exclusions
          auth={auth}
          online={online}
          nextStep={nextStep}
          sequenceId={sequence.id}
          onCloseModal={onCloseModal}
          exclusionsAllowed={exclusionsAllowed}
        />
      )}
      {step === 4 && (
        <Assignables
          auth={auth}
          online={online}
          sequence={sequence}
          afterSave={afterSave}
          onCloseModal={onCloseModal}
        />
      )}
    </>
  );
};

Component.defaultProps = {
  sequence: undefined
};

Component.propTypes = {
  online: PropTypes.bool.isRequired,
  afterSave: PropTypes.func.isRequired,
  sequence: PropTypes.instanceOf(Object),
  onCloseModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Component;
