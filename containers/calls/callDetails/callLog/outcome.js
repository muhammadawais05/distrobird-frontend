import PropTypes from "prop-types";
import { Field } from "react-final-form";
import { useEffect, useState } from "react";

import { OUTCOME_TYPES } from "../../../../lib/callUtil";
import SelectInput from "../../../../components/inputs/selectInput/selectInput";
import CallDispositionsSearch from "../../../callDispositions/callDispositionsSearch";

const Outcome = ({ auth, online, values, formChange, callCampaign }) => {
  const [dispositionSearchParams, setDispositionSearchParams] = useState({
    call_campaign_id: callCampaign?.id,
    type: callCampaign ? "for_like_campaign_disposition" : "for_like_disposition"
  });

  useEffect(() => {
    const params = {
      call_campaign_id: callCampaign?.id,
      type: callCampaign ? "for_like_campaign_disposition" : "for_like_disposition"
    };
    const connected = values.connection?.value === "connected";
    if (connected) {
      if (values.outcome_type) {
        params.outcome_type = values.outcome_type.value;
      } else {
        return;
      }
    } else {
      params.connected = false;
    }
    setDispositionSearchParams(params);
  }, [values.outcome_type, values.connection, callCampaign]);

  const onOutcomeTypeChange = (val) => {
    formChange("outcome_type", val);
    formChange("disposition", undefined);
  };

  return (
    <>
      {values.connection.value === "connected" && (
        <div className="call-disposition-block">
          <div className="input-group">
            <label className="input-label">Outcome</label>
            <Field
              name="outcome_type"
              component={SelectInput}
              options={OUTCOME_TYPES}
              className="input-select"
              onChange={onOutcomeTypeChange}
              placeholder="Select outcome type"
            />
          </div>
        </div>
      )}
      {values.connection.value === "is_not_connected" || dispositionSearchParams.outcome_type ? (
        <div className="call-disposition-block">
          <div className="input-group">
            <label className="input-label">
              <div>Disposition</div>
            </label>
            <Field
              usePortal
              searchable
              auth={auth}
              cacheOptions
              online={online}
              name="disposition"
              className="input-select"
              params={dispositionSearchParams}
              component={CallDispositionsSearch}
              placeholder="Search call dispositions"
              validate={(val) => (val ? undefined : "Required")}
            />
          </div>
        </div>
      ) : null}
    </>
  );
};

Outcome.defaultProps = {
  callCampaign: undefined
};

Outcome.propTypes = {
  online: PropTypes.bool.isRequired,
  formChange: PropTypes.func.isRequired,
  callCampaign: PropTypes.instanceOf(Object),
  auth: PropTypes.instanceOf(Object).isRequired,
  values: PropTypes.instanceOf(Object).isRequired
};

export default Outcome;
