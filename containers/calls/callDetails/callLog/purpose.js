import PropTypes from "prop-types";
import { Field } from "react-final-form";

import CallPurposesSearch from "../../../callPurposes/callPurposesSearch";

const params = { type: "for_like_purpose" };

const Purpose = ({ auth, online }) => {
  return (
    <div className="input-group">
      <label className="input-label">Call purpose</label>
      <Field
        multi
        clearable
        usePortal
        searchable
        auth={auth}
        cacheOptions
        params={params}
        online={online}
        name="purposes"
        className="input-select"
        component={CallPurposesSearch}
        placeholder="Search call purposes"
      />
    </div>
  );
};

Purpose.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Purpose;
