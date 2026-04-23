import PropTypes from "prop-types";
import { Field } from "react-final-form";

import callPurposesSearch from "../../../../callPurposes/callPurposesSearch";

const params = { type: "for_like_purpose" };

const Purpose = ({ auth, online }) => {
  return (
    <div className="dropdown-menu-background">
      <div className="dropdown-menu-generic-header-container">
        <h6 className="dropdown-menu-generic-header">Purpose</h6>
      </div>
      <div className="dropdown-menu-script-inner">
        <div className="dropdown-menu-toggle-input-inner-container">
          <Field
            multi
            darkMode
            usePortal
            searchable
            auth={auth}
            params={params}
            online={online}
            name="purposes"
            className="input-select"
            component={callPurposesSearch}
            placeholder="Search call purposes"
          />
        </div>
      </div>
    </div>
  );
};

Purpose.propTypes = {
  online: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default Purpose;
