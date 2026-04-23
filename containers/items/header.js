import PropTypes from "prop-types";
import { useRef } from "react";

import QueryFilter from "../../components/queryBuilder/queryFilter";

const ItemHeader = ({
  auth,
  online,
  pageKey,
  onChange,
  canCreate,
  openCreateSlideOut
}) => {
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
        <div className="level-right">
          {canCreate && (
            <div className="level-item">
              <button
                type="button"
                className="button is-link"
                onClick={openCreateSlideOut}
                disabled={!auth?.organization?.id}
              >
                Create Item
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

ItemHeader.propTypes = {
  online: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  pageKey: PropTypes.string.isRequired,
  canCreate: PropTypes.bool.isRequired,
  auth: PropTypes.instanceOf(Object).isRequired,
  openCreateSlideOut: PropTypes.func.isRequired
};

export default ItemHeader;
