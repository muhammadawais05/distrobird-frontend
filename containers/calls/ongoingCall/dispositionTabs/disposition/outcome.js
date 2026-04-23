import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useEffect, useState } from "react";

import { OUTCOME_TYPES } from "../../../../../lib/callUtil";
import SelectInput from "../../../../../components/inputs/selectInput/selectInput";
import callDispositionsSearch from "../../../../callDispositions/callDispositionsSearch";

const Outcome = ({ auth, online, values, formChange, currentCallData }) => {
  const [dispositionSearchParams, setDispositionSearchParams] = useState({
    call_campaign_id: currentCallData.callCampaign?.id,
    type: currentCallData.callCampaign ? "for_like_campaign_disposition" : "for_like_disposition"
  });

  useEffect(() => {
    const params = {
      call_campaign_id: currentCallData.callCampaign?.id,
      type: currentCallData.callCampaign ? "for_like_campaign_disposition" : "for_like_disposition"
    };
    const connected = values.connection_status === "yes";
    if (connected) {
      if (values.outcome_type) {
        params.outcome_type = values.outcome_type.value;
      } else {
        params.connected = true;
      }
    } else {
      params.connected = false;
    }
    setDispositionSearchParams(params);
  }, [values.outcome_type, values.connection_status, currentCallData.callCampaign]);

  const onOutcomeTypeChange = (val) => {
    formChange("outcome_type", val);
    formChange("disposition", undefined);
  };

  return (
    <div className="dropdown-menu-background">
      <div className="dropdown-menu-generic-header-container">
        <h6 className="dropdown-menu-generic-header">Outcome</h6>
      </div>
      <div className="dropdown-menu-script-inner">
        {values.connection_status === "yes" && (
          <div className="input-group">
            <label className="input-label">
              <div>Outcome type</div>
            </label>
            <Field
              darkMode
              usePortal
              name="outcome_type"
              component={SelectInput}
              options={OUTCOME_TYPES}
              className="input-select"
              onChange={onOutcomeTypeChange}
              placeholder="Select outcome type"
            />
          </div>
        )}
        {values.connection_status === "no" || values.outcome_type ? (
          <div className="input-group">
            <label className="input-label">
              <div>Disposition</div>
            </label>
            <Field
              darkMode
              usePortal
              searchable
              auth={auth}
              online={online}
              name="disposition"
              className="input-select"
              params={dispositionSearchParams}
              component={callDispositionsSearch}
              placeholder="Search call dispositions"
            />
          </div>
        ) : null}
      </div>
    </div>
  );
};

Outcome.propTypes = {
  online: PropTypes.bool.isRequired,
  formChange: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired,
  currentCallData: PropTypes.instanceOf(Object).isRequired
};

export default Outcome;
