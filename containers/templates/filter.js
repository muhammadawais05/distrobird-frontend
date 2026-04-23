import PropTypes from "prop-types";
import { useMemo } from "react";

import QueryFilter from "../../components/queryBuilder/queryFilter";

const TemplatesFilter = ({ auth, page, online, filterBoxRef, updateFilters }) => {
  const filterPage = useMemo(() => ({ page }), [page]);

  return (
    <section className="table-options-wrapper" ref={filterBoxRef}>
      <div className="table-options-group level">
        <div className="level-left filters-section">
          <div className="level-item">
            <QueryFilter auth={auth} online={online} params={filterPage} onChange={updateFilters} />
          </div>
        </div>
      </div>
    </section>
  );
};

TemplatesFilter.propTypes = {
  page: PropTypes.string.isRequired,
  online: PropTypes.bool.isRequired,
  updateFilters: PropTypes.func.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  filterBoxRef: PropTypes.instanceOf(Object).isRequired
};

export default TemplatesFilter;
