import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useRef, useState, useCallback } from "react";

import { updateMember } from "../../../../actions/members";
import { NGP_VAN_HEADERS } from "../../../../config/ngpVan";
import SuspenseComponent from "../../../../components/suspense";
import { valuesToHeaders } from "../../../../lib/resourceUtil/people";
import MapVariable from "../../../../components/people/variables/map";
import FooterSkeleton from "../../../../components/skeletons/modals/importFooter";
import useGetMemberSettings from "../../../../components/hooks/useGetMemberSettings";

const VariablesInfo = ({
  auth,
  online,
  nextStep,
  dataToSubmit,
  updateMember,
  previousStep,
  onCloseModal
}) => {
  const [invalid, setInvalid] = useState(true);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const selectedHeaders = useRef(NGP_VAN_HEADERS[dataToSubmit.data.van_type]);

  const { settings } = useGetMemberSettings({ auth, online });

  const transformHeaders = useCallback(() => {
    dataToSubmit.headers = valuesToHeaders(
      dataToSubmit.headers,
      selectedHeaders.current
    );
  }, [dataToSubmit]);

  const callback = useCallback(
    (values, invalid, isLoading) => {
      dataToSubmit.headers = values;
      setInvalid(invalid);
      if (!isLoading) setLoading(isLoading);
    },
    [dataToSubmit]
  );

  const onContinue = useCallback(() => {
    transformHeaders();
    nextStep();
  }, [nextStep, transformHeaders]);

  const handleSubmit = useCallback(() => {
    if (!online) return undefined;

    transformHeaders();
    setSubmitting(true);

    const data = { settings: {} };
    data.settings[dataToSubmit.data.van_type] = dataToSubmit.headers;
    return updateMember(auth.member.id, data)
      .then(() => {
        setSubmitting(false);
        nextStep();
      })
      .catch((e) => {
        return e;
      });
  }, [
    online,
    nextStep,
    updateMember,
    auth.member.id,
    transformHeaders,
    dataToSubmit?.headers,
    dataToSubmit?.data?.van_type
  ]);

  const renderFooter = useCallback(() => {
    return (
      <footer className="relay-modal-footer">
        <button
          type="button"
          onClick={previousStep}
          className="button is-outlined left"
        >
          Back
        </button>
        <button
          type="button"
          onClick={onCloseModal}
          className="button is-outlined"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={onContinue}
          className="button is-link"
          disabled={invalid || submitting}
        >
          Continue
        </button>
        <button
          type="button"
          onClick={handleSubmit}
          className="button is-link"
          disabled={invalid || submitting || !online}
        >
          Save & Continue
        </button>
      </footer>
    );
  }, [
    online,
    invalid,
    submitting,
    onContinue,
    handleSubmit,
    onCloseModal,
    previousStep
  ]);

  return (
    <>
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">NGP Van Map Attributes</div>
        <div className="close-button" onClick={onCloseModal} />
      </header>
      <div className="progress-nav-wrapper">
        <div className="progress-nav done">
          <div className="progress-nav-status">
            <i className="fas fa-sm fa-check" />
          </div>
          <div className="progress-nav-name">Select Category</div>
        </div>
        <div className="progress-nav current">
          <div className="progress-nav-status">2</div>
          <div className="progress-nav-name">Map Attributes</div>
        </div>
        <div className="progress-nav">
          <div className="progress-nav-status">3</div>
          <div className="progress-nav-name">Import List</div>
        </div>
        <div className="progress-nav">
          <div className="progress-nav-status">4</div>
          <div className="progress-nav-name">Enrich data</div>
        </div>
        <div className="progress-nav">
          <div className="progress-nav-status">5</div>
          <div className="progress-nav-name">Validate & import</div>
        </div>
      </div>

      <MapVariable
        auth={auth}
        type="upload"
        online={online}
        callback={callback}
        settings={settings}
        attributes={selectedHeaders.current} // NGP VAN Headers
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
  auth: PropTypes.instanceOf(Object).isRequired,
  dataToSubmit: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { updateMember })(VariablesInfo);
