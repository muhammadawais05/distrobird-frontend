import PropTypes from "prop-types";
import { connect } from "react-redux";
import { useState, useRef } from "react";

import getPath from "../../../../config/url";
import { useWithSWR } from "../../../../components/swr/withSWR";
import AddVariable from "../../../../components/people/variables/add";
import { getMergeVariables } from "../../../../actions/mergeVariables";
import { valuesToCustomData, mergeVariablesParams } from "../../../../lib/resourceUtil/people";

const VariablesInfo = ({ auth, online, nextStep, onCloseModal, dataToSubmit, getMergeVariables }) => {
  const baseUrl = useRef("");
  const [loading, setLoading] = useState(true);
  const [invalid, setInvalid] = useState(false);

  // Generate URLS
  if (baseUrl.current === "" && auth.organization?.id) {
    baseUrl.current = getPath("mergeVariablesPath", {
      organization_id: auth.organization.id
    }).route;
  }

  const { data } = useWithSWR({
    auth,
    online,
    baseUrl: baseUrl.current,
    fetcher: getMergeVariables,
    params: mergeVariablesParams
  });

  const onContinue = () => {
    dataToSubmit.attributes = valuesToCustomData(dataToSubmit.attributes);
    nextStep();
  };

  const callback = ({ values, invalid }) => {
    dataToSubmit.attributes = values;
    setInvalid(invalid);
  };

  return (
    <>
      <header className="relay-modal-header">
        <div className="relay-modal-header-text">Add Attributes</div>
        <div
          tabIndex="0"
          role="button"
          onClick={onCloseModal}
          className="close-button"
          onKeyUp={(e) => isEnterKeyEvent(e) && onCloseModal()}
        />
      </header>
      <div className="progress-nav-wrapper is-small">
        <div className="progress-nav done">
          <div className="progress-nav-status">
            <i className="fas fa-sm fa-check" />
          </div>
          <div className="progress-nav-name">Add person data</div>
        </div>
        <div className="progress-nav current">
          <div className="progress-nav-status">2</div>
          <div className="progress-nav-name">Add attributes</div>
        </div>
        <div className="progress-nav">
          <div className="progress-nav-status">3</div>
          <div className="progress-nav-name">Enrich data</div>
        </div>
      </div>
      <AddVariable data={data} type="modal" callback={callback} setLoading={setLoading} />
      <footer className="relay-modal-footer">
        <button type="button" onClick={() => nextStep()} className="button left is-outlined">
          Skip
        </button>
        <button type="button" onClick={onCloseModal} className="button is-outlined">
          Cancel
        </button>
        <button type="submit" onClick={onContinue} className="button is-link" disabled={invalid || loading}>
          Add Attributes
        </button>
      </footer>
    </>
  );
};

VariablesInfo.propTypes = {
  online: PropTypes.bool.isRequired,
  nextStep: PropTypes.func.isRequired,
  onCloseModal: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  dataToSubmit: PropTypes.instanceOf(Object).isRequired
};

export default connect(null, { getMergeVariables })(VariablesInfo);
