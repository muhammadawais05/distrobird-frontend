import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useRef, useEffect } from "react";
import { serialize as objectToFormData } from "object-to-formdata";

import DistroModal from "../../../components/modal";
import IntegrationSuccess from "./integrationSuccess";
import NgpVanEnableIntegration from "./enableIntegration";
import Confirmation from "../../people/import/confirmation";
import VariablesInfo from "../../people/import/ngpVan/variablesInfo";
import EnrichmentInfo from "../../people/import/ngpVan/enrichmentInfo";
import ValidationInfo from "../../people/import/ngpVan/validationInfo";
import TypeAndGroupInfo from "../../people/import/ngpVan/typeAndGroupInfo";
import createDataUpload from "../../../actions/dataUploads/createDataUpload";
import NgpSavedListSelection from "../../people/import/ngpVan/savedListSelection";

const modalHeader = {
  title: "Import NGP List",
  subHeadings: [
    "Select Category",
    "Map Attributes",
    "Import List",
    "Enrich data",
    "Validate & import"
  ]
};

const modalClasses = [
  "",
  "integrations-modal relay-modal",
  "map-attributes-modal campaign-summary-modal relay-modal",
  "relay-modal import-csv-modal import-ngp-list",
  "map-attributes-modal relay-modal",
  "relay-modal import-csv-modal import-ngp-list",
  "import-csv-modal relay-modal",
  "import-csv-modal relay-modal",
  "import-csv-modal relay-modal"
];

const NgpVanIntegrationModal = ({
  auth,
  online,
  mutate,
  integration_id,
  createDataUpload
}) => {
  const [step, setStep] = useState(1);
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const dataToSubmit = useRef({});

  const nextStep = () => setStep((stp) => stp + 1);
  const previousStep = () => setStep((stp) => stp - 1);

  const onSubmit = () => {
    if (!online) return undefined;

    const dataUpload = objectToFormData({
      data_upload: {
        source: "ngp",
        data: dataToSubmit.current.data,
        headers: dataToSubmit.current.headers,
        assignables: dataToSubmit.current.assignables,
        validation_info: dataToSubmit.current.validation_info,
        enrichment_info: dataToSubmit.current.enrichment_info
      }
    });
    setSubmitting(true);

    return createDataUpload(dataUpload).then((response) => {
      setSubmitting(false);
      if (response?.data) {
        dataToSubmit.current.id = response.data.id;
        nextStep();
      }
    });
  };

  const onOpenModal = () => setOpen(true);

  const onCloseModal = () => {
    setStep(1);
    setOpen(false);
  };

  useEffect(() => {
    if (step === 1 && !open && dataToSubmit.current.organizationIntegrationData)
      mutate(dataToSubmit.current.organizationIntegrationData);
  }, [mutate, open, step]);

  return (
    <div>
      <button type="button" className="button is-link" onClick={onOpenModal}>
        Enable Integration
      </button>
      <DistroModal
        open={open}
        closeModal={onCloseModal}
        modalClass={modalClasses[step]}
      >
        {step === 1 && (
          <NgpVanEnableIntegration
            online={online}
            nextStep={nextStep}
            onCloseModal={onCloseModal}
            previousStep={previousStep}
            integration_id={integration_id}
            dataToSubmit={dataToSubmit.current}
          />
        )}
        {step === 2 && (
          <IntegrationSuccess nextStep={nextStep} onCloseModal={onCloseModal} />
        )}
        {step === 3 && (
          <TypeAndGroupInfo
            auth={auth}
            online={online}
            nextStep={nextStep}
            previousStep={previousStep}
            onCloseModal={onCloseModal}
            dataToSubmit={dataToSubmit.current}
          />
        )}
        {step === 4 && (
          <VariablesInfo
            auth={auth}
            online={online}
            nextStep={nextStep}
            onCloseModal={onCloseModal}
            previousStep={previousStep}
            dataToSubmit={dataToSubmit.current}
          />
        )}
        {step === 5 && (
          <NgpSavedListSelection
            auth={auth}
            nextStep={nextStep}
            previousStep={previousStep}
            onCloseModal={onCloseModal}
            dataToSubmit={dataToSubmit.current}
          />
        )}
        {step === 6 && (
          <EnrichmentInfo
            nextStep={nextStep}
            previousStep={previousStep}
            onCloseModal={onCloseModal}
            dataToSubmit={dataToSubmit.current}
          />
        )}
        {step === 7 && (
          <ValidationInfo
            auth={auth}
            online={online}
            submitting={submitting}
            onSubmitForm={onSubmit}
            onCloseModal={onCloseModal}
            dataToSubmit={dataToSubmit.current}
          />
        )}
        {step === 8 && (
          <Confirmation
            modalHeader={modalHeader}
            onCloseModal={onCloseModal}
            id={dataToSubmit.current.id}
          />
        )}
      </DistroModal>
    </div>
  );
};

NgpVanIntegrationModal.propTypes = {
  online: PropTypes.bool.isRequired,
  mutate: PropTypes.func.isRequired,
  integration_id: PropTypes.string.isRequired,
  createDataUpload: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { createDataUpload })(NgpVanIntegrationModal);
