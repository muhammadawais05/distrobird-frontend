/* eslint-disable react/function-component-definition */

import has from "lodash/has";
import PropTypes from "prop-types";
import { useDispatch } from "react-redux";
import { useRef, useState, useCallback } from "react";
import { serialize as objectToFormData } from "object-to-formdata";

import VariablesInfo from "./variablesInfo";
import FileSelection from "./fileSelection";
import EnrichmentInfo from "./enrichmentInfo";
import ValidationInfo from "./validationInfo";
import { GROUP_ATTR } from "../../../../config/form";
import { orgVocab } from "../../../../lib/resourceUtil/organization";
import generalNotification from "../../../../lib/notifications/general";
import { openToastr } from "../../../../reducers/toastrBox/toastrBoxReducer";
import createDataUpload from "../../../../actions/dataUploads/createDataUpload";

const PeopleImportModal = ({ auth, online, sequenceId, onCloseModal }) => {
  const dispatch = useDispatch();

  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);

  const dataToSubmit = useRef({});

  const onSubmitForm = useCallback(() => {
    if (!online) return;
    // group info needs to be added back because it was removed before attribute mapping where it isn't needed
    if (has(dataToSubmit.current.attributes, GROUP_ATTR)) {
      dataToSubmit.current.headers.data_types[GROUP_ATTR] = "String";
      dataToSubmit.current.headers.mappings[GROUP_ATTR] = GROUP_ATTR;
    }

    const dataUpload = objectToFormData({
      data_upload: {
        source: "csv",
        sequence_id: sequenceId,
        file: dataToSubmit.current.file,
        headers: dataToSubmit.current.headers,
        assignables: dataToSubmit.current.assignables,
        validation_info: dataToSubmit.current.validation_info,
        enrichment_info: dataToSubmit.current.enrichment_info
      }
    });
    setSubmitting(true);
    // TODO: if file validation fails, return user to step 1 and set submitting to false
    dispatch(createDataUpload(dataUpload)).then((response) => {
      setSubmitting(false);
      if (response && response.data) {
        if (!sequenceId)
          dispatch(
            openToastr(generalNotification({ resource: "people", notificationText: "Csv uploaded successfully" }))
          );
        onCloseModal();
      }
    });
  }, [dispatch, onCloseModal, online, sequenceId]);

  const closeModal = useCallback(() => {
    dataToSubmit.current = {};
    setStep(1);
    onCloseModal();
  }, [onCloseModal]);

  const nextStep = useCallback(() => setStep((state) => state + 1), []);
  const previousStep = useCallback(() => setStep((state) => state - 1), []);
  const peopleVocabulary = orgVocab(auth).contacts;

  return (
    <>
      {step === 1 && (
        <FileSelection
          nextStep={nextStep}
          onCloseModal={closeModal}
          previousStep={previousStep}
          dataToSubmit={dataToSubmit.current}
          peopleVocabulary={peopleVocabulary}
        />
      )}
      {step === 2 && (
        <VariablesInfo
          auth={auth}
          online={online}
          nextStep={nextStep}
          onCloseModal={closeModal}
          previousStep={previousStep}
          dataToSubmit={dataToSubmit.current}
          peopleVocabulary={peopleVocabulary}
        />
      )}
      {step === 3 && (
        <EnrichmentInfo
          auth={auth}
          nextStep={nextStep}
          onCloseModal={closeModal}
          peopleVocabulary={peopleVocabulary}
          dataToSubmit={dataToSubmit.current}
        />
      )}
      {step === 4 && (
        <ValidationInfo
          auth={auth}
          online={online}
          submitting={submitting}
          onCloseModal={closeModal}
          onSubmitForm={onSubmitForm}
          peopleVocabulary={peopleVocabulary}
          dataToSubmit={dataToSubmit.current}
        />
      )}
    </>
  );
};

PeopleImportModal.defaultProps = {
  sequenceId: undefined
};

PeopleImportModal.propTypes = {
  sequenceId: PropTypes.number,
  online: PropTypes.bool.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default PeopleImportModal;
