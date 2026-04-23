import PropTypes from "prop-types";
import { singular } from "pluralize";
import { useState, useRef } from "react";

import Person from "./person";
import Attributes from "./attributes";
import Enrichment from "./enrichment";
import DistroModal from "../../../../components/modal";
import { orgVocab } from "../../../../lib/resourceUtil/organization";

const PersonCreateModal = ({ auth, online, updatePeopleState, disableClickHandler }) => {
  const dataToSubmit = useRef({});
  const [step, setStep] = useState(1);
  const [open, setOpen] = useState(false);

  const onOpenModal = () => {
    disableClickHandler(true);
    setOpen(true);
  };

  const nextStep = () => setStep(step + 1);

  const onCloseModal = () => {
    const { personResponse } = dataToSubmit.current;

    dataToSubmit.current = {};
    disableClickHandler(false);

    if (personResponse) {
      updatePeopleState(personResponse);
      setOpen(false);
    }
    setStep(1);
  };

  return (
    <>
      <a onClick={onOpenModal} className="dropdown-item">
        {`Add a single ${singular(orgVocab(auth).contacts.toLowerCase())}`}
      </a>
      <DistroModal open={open} closeModal={onCloseModal} modalClass="add-person-modal relay-modal">
        {step === 1 && (
          <Person
            auth={auth}
            online={online}
            nextStep={nextStep}
            onCloseModal={onCloseModal}
            dataToSubmit={dataToSubmit.current}
          />
        )}
        {step === 2 && (
          <Attributes
            auth={auth}
            online={online}
            nextStep={nextStep}
            onCloseModal={onCloseModal}
            dataToSubmit={dataToSubmit.current}
          />
        )}
        {step === 3 && (
          <Enrichment auth={auth} online={online} onCloseModal={onCloseModal} dataToSubmit={dataToSubmit.current} />
        )}
      </DistroModal>
    </>
  );
};

PersonCreateModal.propTypes = {
  online: PropTypes.bool.isRequired,
  updatePeopleState: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  disableClickHandler: PropTypes.func.isRequired
};

export default PersonCreateModal;
