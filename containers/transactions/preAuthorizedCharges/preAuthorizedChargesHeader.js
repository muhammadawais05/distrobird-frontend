import PropTypes from "prop-types";
import { useRef } from "react";

import QueryFilter from "../../../components/queryBuilder/queryFilter";

const PreAuthorizedChargesHeader = ({ auth, online, pageKey, onChange }) => {
  const params = useRef({ page: pageKey });

  return (
    <section className="table-options-wrapper">
      <div className="table-options-group level">
        <div className="level-left filters-section">
          <QueryFilter
            auth={auth}
            online={online}
            onChange={onChange}
            params={params.current}
          />
        </div>
      </div>
    </section>
  );
};

PreAuthorizedChargesHeader.propTypes = {
  online: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  pageKey: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default PreAuthorizedChargesHeader;
