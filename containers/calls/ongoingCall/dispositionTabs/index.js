import PropTypes from "prop-types";
import { useState } from "react";

import Tabs from "./tabs";
import Script from "./script";
import Playbook from "./playbook";
import Disposition from "./disposition";

const DispositionTabs = ({
  form,
  auth,
  values,
  online,
  submitting,
  handleSubmit,
  currentCallData,
  telnyxCallEnded,
  canLogCallSentiment,
  hasValidationErrors
}) => {
  const [currentTab, setCurrentTab] = useState("disposition");

  return (
    <div className="dropdown-menu assign-conversation for-call-participants is-dark is-opened">
      <div className="dropdown-content">
        {currentCallData.callCampaign && <Tabs currentTab={currentTab} setCurrentTab={setCurrentTab} />}
        <div className="dropdown-menu-body">
          <div className="dropdown-menu-main-container">
            {currentTab === "disposition" && (
              <>
                {!!values.playbook_fields?.length && <Playbook />}
                <Disposition
                  auth={auth}
                  online={online}
                  values={values}
                  formChange={form.change}
                  currentCallData={currentCallData}
                  canLogCallSentiment={canLogCallSentiment}
                />
              </>
            )}
            {currentTab === "script" && <Script currentCallData={currentCallData} />}
          </div>
        </div>
        <div className="dropdown-menu-footer">
          <button
            type="submit"
            onClick={handleSubmit}
            className="button is-success is-fullwidth"
            disabled={submitting || !telnyxCallEnded || hasValidationErrors || currentTab !== "disposition"}
          >
            Log Call
          </button>
        </div>
      </div>
    </div>
  );
};

DispositionTabs.propTypes = {
  online: PropTypes.bool.isRequired,
  submitting: PropTypes.bool.isRequired,
  handleSubmit: PropTypes.func.isRequired,
  telnyxCallEnded: PropTypes.bool.isRequired,
  form: PropTypes.instanceOf(Object).isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  hasValidationErrors: PropTypes.bool.isRequired,
  canLogCallSentiment: PropTypes.func.isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  currentCallData: PropTypes.instanceOf(Object).isRequired
};

export default DispositionTabs;
