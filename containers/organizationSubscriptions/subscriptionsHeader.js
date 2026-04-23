import PropTypes from "prop-types";
import { useRef } from "react";

import QueryFilter from "../../components/queryBuilder/queryFilter";

const params = { page: "subscriptions_index" };

const SubscriptionsHeader = ({ auth, online, onChange }) => {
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

SubscriptionsHeader.propTypes = {
  online: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  pageKey: PropTypes.string.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default SubscriptionsHeader;
