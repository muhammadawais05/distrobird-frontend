import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useCallback, useState } from "react";

import { updateMember } from "../../../../actions/members";
import SuspenseComponent from "../../../../components/suspense";
import { valuesToHeaders } from "../../../../lib/resourceUtil/people";
import MapVariable from "../../../../components/people/variables/map";
import FooterSkeleton from "../../../../components/skeletons/modals/importFooter";
import useGetMemberSettings from "../../../../components/hooks/useGetMemberSettings";

const VariablesInfo = ({
  auth,
  online,
  nextStep,
  previousStep,
  onCloseModal,
  updateMember,
  dataToSubmit,
  peopleVocabulary
}) => {
  const [invalid, setInvalid] = useState(true);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const { settings, loading: loadingSettings } = useGetMemberSettings({ auth, online });

  const transformHeaders = useCallback(() => {
    dataToSubmit.headers = valuesToHeaders(dataToSubmit.headers, dataToSubmit.attributes);
  }, [dataToSubmit]);

  const onContinue = useCallback(() => {
    transformHeaders();
    nextStep();
  }, [nextStep, transformHeaders]);

  const callback = useCallback(
    (values, isInvalid, isLoading) => {
      dataToSubmit.headers = values;
      setInvalid(isInvalid);
      if (!isLoading) setLoading(isLoading);
    },
    [dataToSubmit]
  );

  const saveCsvMappedAttrs = useCallback(() => {
    transformHeaders();

    // TODO ADD A SAVING INDICATOR THAT OVERLAYS THE MODALS
    setSubmitting(true);

    updateMember(auth.member.id, {
      type: "for_people_settings",
      settings: { csv_attributes: dataToSubmit.headers }
    }).then(() => {
      setSubmitting(false);
      nextStep();
    });
  }, [nextStep, updateMember, auth.member.id, transformHeaders, dataToSubmit?.headers]);

  const renderFooter = useCallback(() => {
    return (
      <footer className="relay-modal-footer">
        <button type="button" onClick={onCloseModal} className="button left is-outlined">
          Cancel
        </button>
        {previousStep ? (
          <button type="button" onClick={previousStep} className="button is-outlined">
            Previous Step
          </button>
        ) : (
          ""
        )}
        <button type="button" onClick={onContinue} className="button is-outlined" disabled={invalid || submitting}>
          Continue
        </button>
        <button type="button" className="button is-link" onClick={saveCsvMappedAttrs} disabled={invalid || submitting}>
          Save Mappings & Continue
        </button>
      </footer>
    );
  }, [invalid, onContinue, submitting, onCloseModal, previousStep, saveCsvMappedAttrs]);

  return (
    <>
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">Import {peopleVocabulary}</div>
        <div className="close-button" onClick={onCloseModal}></div>
      </header>
      <div className="progress-nav-wrapper">
        <div className="progress-nav done">
          <div className="progress-nav-status">
            <i className="fas fa-sm fa-check" />
          </div>
          <div className="progress-nav-name">Upload CSV</div>
        </div>
        <div className="progress-nav current">
          <div className="progress-nav-status">2</div>
          <div className="progress-nav-name">Manage columns</div>
        </div>
        <div className="progress-nav">
          <div className="progress-nav-status">3</div>
          <div className="progress-nav-name">Enrich data</div>
        </div>
        <div className="progress-nav">
          <div className="progress-nav-status">4</div>
          <div className="progress-nav-name">Manage Visibility</div>
        </div>
      </div>

      <MapVariable
        auth={auth}
        withPreview
        type="upload"
        online={online}
        settings={settings}
        callback={callback}
        loadingSettings={loadingSettings}
        attributes={dataToSubmit.attributes}
      />

      <SuspenseComponent
        hasData
        auth={auth}
        component={renderFooter}
        data={!loading || undefined}
        skeleton={() => <FooterSkeleton />}
      />
    </>
  );
};

VariablesInfo.propTypes = {
  online: PropTypes.bool.isRequired,
  nextStep: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  previousStep: PropTypes.func.isRequired,
  updateMember: PropTypes.func.isRequired,
  peopleVocabulary: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  dataToSubmit: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updateMember })(VariablesInfo);
