import PropTypes from "prop-types";

import QueryFilter from "../../components/queryBuilder/queryFilter";

const params = { page: "calls_index" };

const CallsFilter = ({ auth, online, onChange }) => (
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

CallsFilter.propTypes = {
  online: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired
};

export default CallsFilter;
