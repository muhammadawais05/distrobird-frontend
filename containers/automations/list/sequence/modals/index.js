import PropTypes from "prop-types";
import { useState } from "react";

import Sequence from "./sequence";
import { isEnterKeyEvent } from "../../../../../lib/object";

const SequenceModal = ({ auth, online, record, afterSave, onCloseModal }) => {
  const onEnter = (e) => isEnterKeyEvent(e) && onCloseModal();

  const [sequence, setSequence] = useState(record);

  return (
    <>
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">{sequence ? "Edit sequence" : "Create sequence"}</div>
        <div tabIndex={0} role="button" onKeyUp={onEnter} onClick={onCloseModal} className="close-button" />
      </header>
      <Sequence
        auth={auth}
        online={online}
        sequence={sequence}
        afterSave={afterSave}
        setSequence={setSequence}
        onCloseModal={onCloseModal}
      />
    </>
  );
};

SequenceModal.defaultProps = {
  record: undefined
};

SequenceModal.propTypes = {
  online: PropTypes.bool.isRequired,
  record: PropTypes.instanceOf(Object),
  afterSave: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default SequenceModal;
