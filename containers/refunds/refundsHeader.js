import PropTypes from "prop-types";
import { useRef } from "react";

import QueryFilter from "../../components/queryBuilder/queryFilter";

const params = { page: "refunds_index" };

const RefundsHeader = ({ auth, online, pageKey, onChange }) => {
  return (
    <section className="table-options-wrapper">
      <div className="table-options-group level">
        <div className="level-left filters-section">
          <QueryFilter
            auth={auth}
            params={params}
            online={online}
            onChange={onChange}
          />
        </div>
      </div>
    </section>
  );
};

RefundsHeader.propTypes = {
  online: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default RefundsHeader;
