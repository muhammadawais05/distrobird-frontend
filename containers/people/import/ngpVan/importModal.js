import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useRef, useCallback, useState } from "react";
import { serialize as objectToFormData } from "object-to-formdata";

import Confirmation from "../confirmation";
import VariablesInfo from "./variablesInfo";
import EnrichmentInfo from "./enrichmentInfo";
import ValidationInfo from "./validationInfo";
import TypeAndGroupInfo from "./typeAndGroupInfo";
import DistroModal from "../../../../components/modal";
import NgpSavedListSelection from "./savedListSelection";
import createDataUpload from "../../../../actions/dataUploads/createDataUpload";

const modalHeader = {
  title: "Import NGP List",
  subHeadings: ["Select Category", "Map Attributes", "Import List", "Enrich data", "Validate & import"]
};

const modalClasses = [
  "",
  "relay-modal import-csv-modal import-ngp-list",
  "map-attributes-modal relay-modal",
  "relay-modal import-csv-modal import-ngp-list",
  "import-csv-modal relay-modal",
  "import-csv-modal relay-modal",
  "import-csv-modal relay-modal"
];

const NgpImportModal = ({ online, auth, disableClickHandler }) => {
  const dispatch = useDispatch();

  const [step, setStep] = useState(1);
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const dataToSubmit = useRef({});

  const nextStep = useCallback(() => {
    setStep((state) => state + 1);
  }, []);

  const previousStep = useCallback(() => {
    setStep((state) => state - 1);
  }, []);

  const onSubmit = useCallback(() => {
    if (!online) return;

    const dataUpload = objectToFormData({
      data_upload: {
        source: "ngp",
        data: dataToSubmit.current.data,
        headers: dataToSubmit.current.headers,
        validation_info: dataToSubmit.current.validation_info,
        enrichment_info: dataToSubmit.current.enrichment_info
      }
    });
    setSubmitting(true);
    dispatch(createDataUpload(dataUpload)).then((response) => {
      setSubmitting(false);
      if (response && response.data) {
        dataToSubmit.current.id = response.data.id;
        nextStep();
      }
    });
  }, [nextStep, online, dispatch]);

  const onOpenModal = useCallback(() => {
    disableClickHandler(true);
    setOpen(true);
  }, [disableClickHandler]);

  const onCloseModal = useCallback(() => {
    disableClickHandler(false);
    dataToSubmit.current = {};
    setOpen(false);
    setStep(1);
  }, [disableClickHandler]);

  return (
    <>
      <a onClick={onOpenModal} className="dropdown-item">
        Import From NGP Van
      </a>
      <DistroModal open={open} closeModal={onCloseModal} modalClass={`${modalClasses[step]}`}>
        {step === 1 && (
          <TypeAndGroupInfo
            online={online}
            nextStep={nextStep}
            previousStep={previousStep}
            onCloseModal={onCloseModal}
            dataToSubmit={dataToSubmit.current}
          />
        )}
        {step === 2 && (
          <VariablesInfo
            auth={auth}
            online={online}
            nextStep={nextStep}
            previousStep={previousStep}
            onCloseModal={onCloseModal}
            dataToSubmit={dataToSubmit.current}
          />
        )}
        {step === 3 && (
          <NgpSavedListSelection
            auth={auth}
            online={online}
            nextStep={nextStep}
            previousStep={previousStep}
            onCloseModal={onCloseModal}
            dataToSubmit={dataToSubmit.current}
          />
        )}
        {step === 4 && (
          <EnrichmentInfo
            nextStep={nextStep}
            previousStep={previousStep}
            onCloseModal={onCloseModal}
            dataToSubmit={dataToSubmit.current}
          />
        )}
        {step === 5 && (
          <ValidationInfo
            auth={auth}
            online={online}
            submitting={submitting}
            onSubmitForm={onSubmit}
            onCloseModal={onCloseModal}
            dataToSubmit={dataToSubmit.current}
          />
        )}
        {step === 6 && (
          <Confirmation id={dataToSubmit.current.id} modalHeader={modalHeader} onCloseModal={onCloseModal} />
        )}
      </DistroModal>
    </>
  );
};

NgpImportModal.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  disableClickHandler: PropTypes.func.isRequired
};

export default NgpImportModal;
